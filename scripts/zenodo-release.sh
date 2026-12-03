#!/usr/bin/env bash
# Publishes a GitHub release of this repository as a new version of its Zenodo record.
#
#   ZENODO_TOKEN=... scripts/zenodo-release.sh <tag> [--dry-run]
#
# The record's concept DOI (10.5281/zenodo.24763617) always resolves to the newest
# version. This script asks Zenodo for the newest version, opens a new-version draft
# from it, replaces the file with the release archive from GitHub, sets the version,
# date and release link from the tag and the metadata from .zenodo.json, and
# publishes. Publishing mints a DOI and cannot be undone. --dry-run does every step
# except publishing and then deletes the draft. The release workflow
# (.github/workflows/zenodo.yml) runs it when a release is published; the token is
# the ZENODO_TOKEN repository secret (scopes deposit:write and deposit:actions).
set -euo pipefail

TAG="${1:?usage: zenodo-release.sh <tag> [--dry-run]}"
DRY_RUN="${2:-}"
CONCEPT_ID=24763617
REPO="RRMaximiliano/ed-policies"
API="https://zenodo.org/api"
: "${ZENODO_TOKEN:?set ZENODO_TOKEN}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

auth=(-H "Authorization: Bearer ${ZENODO_TOKEN}")
call() { curl -sS --fail-with-body "${auth[@]}" "$@"; }

# The newest published version of the record. Zenodo's API answers 410 for the
# concept id itself (records/<concept id>), so search the versions instead.
LATEST_ID="$(curl -sSL --fail "${API}/records?q=conceptrecid:${CONCEPT_ID}&all_versions=true&sort=mostrecent&size=1" \
  | jq -r '.hits.hits[0].id // empty')"
[ -n "$LATEST_ID" ] || { echo "no published version found for concept ${CONCEPT_ID}" >&2; exit 1; }
echo "newest version: ${LATEST_ID}"

# A new-version draft (Zenodo reuses an open draft if one exists).
DRAFT_URL="$(call -X POST "${API}/deposit/depositions/${LATEST_ID}/actions/newversion" | jq -r '.links.latest_draft')"
DRAFT_ID="${DRAFT_URL##*/}"
echo "draft: ${DRAFT_ID}"
discard() { call -X DELETE "${API}/deposit/depositions/${DRAFT_ID}" >/dev/null && echo "draft ${DRAFT_ID} deleted"; }
[ "$DRY_RUN" = "--dry-run" ] && trap 'discard; rm -rf "$WORK"' EXIT

call "${API}/deposit/depositions/${DRAFT_ID}" > "$WORK/draft.json"
BUCKET="$(jq -r '.links.bucket' "$WORK/draft.json")"

# Drop the files carried over from the previous version, then upload this release.
for FILE_ID in $(jq -r '.files[].id' "$WORK/draft.json"); do
  call -X DELETE "${API}/deposit/depositions/${DRAFT_ID}/files/${FILE_ID}" >/dev/null
done
ARCHIVE="ed-policies-${TAG}.zip"
curl -sSL --fail -o "$WORK/$ARCHIVE" "https://github.com/${REPO}/archive/refs/tags/${TAG}.zip"
call -X PUT --upload-file "$WORK/$ARCHIVE" "${BUCKET}/${ARCHIVE}" | jq -r '"uploaded \(.key) (\(.size) bytes)"'

# Metadata from .zenodo.json, with this release's version, date and link.
TODAY="$(date -u +%Y-%m-%d)"
jq --arg version "${TAG#v}" --arg date "$TODAY" --arg tree "https://github.com/${REPO}/tree/${TAG}" '
  {metadata: (. + {version: $version, publication_date: $date}
    | .related_identifiers |= map(if .relation == "isSupplementTo" then .identifier = $tree else . end))}
' "$ROOT/.zenodo.json" > "$WORK/meta.json"
call -X PUT -H "Content-Type: application/json" --data @"$WORK/meta.json" \
  "${API}/deposit/depositions/${DRAFT_ID}" | jq -r '"metadata set: version \(.metadata.version), \(.metadata.publication_date)"'

if [ "$DRY_RUN" = "--dry-run" ]; then
  echo "dry run: not publishing"
  exit 0
fi
call -X POST "${API}/deposit/depositions/${DRAFT_ID}/actions/publish" | jq -r '"published \(.doi) (concept \(.conceptdoi))"'
