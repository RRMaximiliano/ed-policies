// Shared authoring step for SITEAL-seeded listed entries. Each country table in
// research/siteal/authoring/<country>.mjs calls author() with its hand-written
// rows; author() writes triage, entries, gaps and held for that country.
//
// Row shape (kept SITEAL records in `kept`, national policies SITEAL lacks in `gaps`):
//   { nid?, name, nameLocal, acronym?, instrument, yearStart, yearEnd?, active, status?,
//     types, pops, summary, urls?, yearUrl?, yearExpect?, statusUrl?, statusExpect?,
//     note?, sitealUrl? (null when SITEAL removed the record page) }
//
// The two failure modes the Mexico check found are refused here:
//   - yearUrl: a page that shows the creation or enactment year (the creation
//     instrument or an official history, never an annual operating-rules edition).
//   - statusUrl: a page that shows the current status (a repeal or replacement for
//     an ended entry; a current law text, 2025 or 2026 operating rules, a current
//     program page or the ministry's latest annual report for an active one).
// yearExpect and statusExpect are this row's own strings on those pages, as sent
// to check-urls.mjs; see gateRow for what they must show. Every cited URL must be
// in the URL check log with status 200 and not marked `blocked` (a bot-check
// page). The script collects every gate error across rows and then throws. A row
// without yearUrl or statusUrl is not emitted: it goes to held/<country>.json with
// the missing fields and its note.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const BANNED = /(aims to|comprehensive|—|–|&)/i;
const DROP_CATEGORIES = ['incidental', 'not-policy-instrument', 'budget-or-fiscal'];

const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const capSlug = (s, max = 48) => (s.length <= max ? s : s.slice(0, max + 1).replace(/-[^-]*$/, ''));

// Words that only date a string: months (Spanish, Portuguese, English) and the
// filler around a date ("13 de febrero de 1959", "ejercicio fiscal 2020").
const DATE_WORDS = new Set(`enero febrero marzo abril mayo junio julio agosto septiembre setiembre octubre
  noviembre diciembre janeiro fevereiro marco maio junho julho setembro outubro novembro dezembro january
  february march april may june july august september october november december de del do da dos das el la
  los las en em a al y e of in the ano anos year years ejercicio exercicio fiscal
  ene feb mar abr jun jul ago sep sept set oct nov dic jan fev apr aug out dez dec
  lunes martes miercoles jueves viernes sabado domingo segunda terca quarta quinta sexta
  feira monday tuesday wednesday thursday friday saturday sunday`.split(/\s+/));

// True when a string names something (a name, an acronym, an instrument number)
// rather than only a year, a year range or a date. A page that has the year proves
// little; another document from the same period has it too.

// implementationStatus: 'national' while active and 'ended' once not, unless the row
// sets `status` because a source says so: 'pilot', 'regional' or 'scaled-down' for an
// active row, 'approved' (signed or enacted, not yet running) for an inactive one.
const ACTIVE_STATUSES = new Set(['pilot', 'regional', 'scaled-down', 'national']);
export function statusFor(row) {
  if (row.status === undefined) return row.active ? 'national' : 'ended';
  if (row.active && ACTIVE_STATUSES.has(row.status)) return row.status;
  if (!row.active && (row.status === 'approved' || row.status === 'ended')) return row.status;
  throw new Error(`status "${row.status}" does not fit active=${row.active}: ${row.name}`);
}

export function namesDocument(s) {
  const rest = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/\b\d{1,4}[/.-]\d{1,2}[/.-]\d{1,4}\b/g, ' ')
    .replace(/\b(1[89]|20)\d\d\b/g, ' ')
    .replace(/\b\d{1,2}\b/g, ' ')
    .replace(/[a-z]+/g, (w) => (DATE_WORDS.has(w) ? ' ' : w));
  return /[a-z0-9]/.test(rest);
}

const who = (row) => (row.nid ? `nid ${row.nid} (${row.name})` : row.name);

// The source gate for one row. A row without yearUrl or statusUrl is held (listed in
// `missing`). A URL that is present must be verified (see below), and the row must
// name its own proof on that page: yearExpect for yearUrl and statusExpect for
// statusUrl, each string checked and passed in the log entry for that URL. Another
// row's string on a shared page (an annual report, a constitution) does not count.
// One yearExpect string must contain yearStart and one must name the document
// (see namesDocument). Returns { missing, errors }.
export function gateRow(row, log) {
  const missing = [];
  const errors = [];
  for (const [urlField, expectField] of [['yearUrl', 'yearExpect'], ['statusUrl', 'statusExpect']]) {
    const url = row[urlField];
    if (!url) {
      missing.push(urlField);
      continue;
    }
    let entry;
    try {
      entry = verified(log, url);
    } catch (err) {
      errors.push(`${who(row)}: ${urlField} ${err.message}`);
      continue;
    }
    const expect = row[expectField];
    if (!Array.isArray(expect) || expect.length === 0 || !expect.every((s) => typeof s === 'string' && s)) {
      errors.push(`${who(row)}: ${urlField} needs ${expectField}, the strings on that page that prove it for this row`);
      continue;
    }
    const unchecked = expect.filter((s) => !(s in (entry.checks ?? {})));
    const failed = expect.filter((s) => entry.checks?.[s] === false);
    if (unchecked.length) errors.push(`${who(row)}: ${expectField} not checked on ${url} (add to check-urls and rerun): ${unchecked.map((s) => JSON.stringify(s)).join(', ')}`);
    if (failed.length) errors.push(`${who(row)}: ${expectField} not found on ${url}: ${failed.map((s) => JSON.stringify(s)).join(', ')}`);
    if (urlField === 'yearUrl' && !expect.some((s) => s.includes(String(row.yearStart)))) {
      errors.push(`${who(row)}: no yearExpect string contains yearStart ${row.yearStart}`);
    }
    if (urlField === 'yearUrl' && !expect.some(namesDocument)) {
      errors.push(`${who(row)}: yearExpect needs a string that names the document (a name, acronym or instrument number), not only a year or date`);
    }
  }
  return { missing, errors };
}

// A row with a nid cites its SITEAL record page first, unless `sitealUrl: null` says
// the page is gone (SITEAL removed it); the nid stays in provenance either way.
export function keepsSitealRecord(row) {
  return Boolean(row.nid) && row.sitealUrl !== null;
}

// The row's other cited URLs in order, each once, without the SITEAL record page
// already cited (a row whose yearUrl is that page would otherwise list it twice).
export function sourceUrls(row, recordUrl) {
  const urls = [...(row.urls ?? []), row.yearUrl, row.statusUrl];
  return [...new Set(urls)].filter((u) => u !== recordUrl);
}

// The URL check log entry for a cited URL. It must exist with status 200 and must
// not be a bot-check page.
export function verified(log, url) {
  const r = log[url];
  if (!r || r.status !== 200) throw new Error(`not verified: ${url}`);
  if (r.blocked) throw new Error(`blocked by a bot check (status 200 but not the page): ${url}`);
  return r;
}

export async function author({ country, label, dup, drop, kept, gaps }) {
  const research = (sub) => path.join(ROOT, 'research/siteal', sub, `${country}.json`);
  const details = JSON.parse(await readFile(research('details'), 'utf8'));
  const log = JSON.parse(await readFile(research('sources'), 'utf8'));
  const byNid = new Map(details.records.map((r) => [r.nid, r]));
  const slugMax = Math.min(48, 64 - country.length - 6);
  const idFor = (row) => `${country}-${capSlug(slug(row.nameLocal ?? row.name), slugMax)}-${row.yearStart}`;

  const checked = (url) => verified(log, url);
  const source = (url) => ({ url, label: label(url), accessed: checked(url).fetchedAt });
  function sitealSource(nid) {
    const r = byNid.get(nid);
    if (!r) throw new Error(`no SITEAL detail for ${nid}`);
    return { url: r.url, label: 'SITEAL (IIEP-UNESCO)', accessed: r.fetchedAt ?? details.fetchedAt };
  }

  function build(row) {
    if (row.summary.length > 220) throw new Error(`summary too long (${row.summary.length}): ${row.name}`);
    if (BANNED.test(row.summary)) throw new Error(`banned phrase: ${row.name}`);
    const record = keepsSitealRecord(row) ? [sitealSource(row.nid)] : [];
    const sources = [...record, ...sourceUrls(row, record[0]?.url).map(source)];
    return {
      id: idFor(row),
      entryType: 'listed',
      name: row.name,
      nameLocal: row.nameLocal,
      ...(row.acronym ? { acronym: row.acronym } : {}),
      country,
      instrument: row.instrument,
      yearStart: row.yearStart,
      ...(row.yearEnd ? { yearEnd: row.yearEnd } : {}),
      isActive: row.active,
      implementationStatus: statusFor(row),
      policyTypes: row.types,
      affectedPopulations: row.pops,
      summaryShort: row.summary,
      evidenceQuality: 'not-reviewed',
      sources,
      ...(row.nid ? { provenance: { siteal: [row.nid] } } : {}),
      _yearUrl: row.yearUrl,
      _statusUrl: row.statusUrl,
      ...(row.note ? { _note: row.note } : {}),
    };
  }

  const held = [];
  const gateErrors = [];
  function emit(rows) {
    const out = [];
    for (const row of rows) {
      const { missing, errors } = gateRow(row, log);
      gateErrors.push(...errors);
      if (errors.length) continue;
      // The id lets merge.mjs tell a duplicate of a held row from a broken duplicateOf.
      if (missing.length) held.push({ ...(row.nid ? { nid: row.nid } : {}), id: idFor(row), name: row.name, missing, note: row.note ?? '' });
      else out.push(build(row));
    }
    return out;
  }

  const entries = emit(kept).sort((a, b) => a.provenance.siteal[0] - b.provenance.siteal[0]);
  const gapEntries = emit(gaps).sort((a, b) => a.yearStart - b.yearStart || a.id.localeCompare(b.id));
  if (gateErrors.length) throw new Error(`${gateErrors.length} source gate error(s):\n  ${gateErrors.join('\n  ')}`);
  held.sort((a, b) => (a.nid ?? Infinity) - (b.nid ?? Infinity) || (a.id ?? '').localeCompare(b.id ?? ''));

  const keptByNid = new Map(kept.map((row) => [row.nid, row]));
  const heldNids = new Map(held.filter((h) => h.nid).map((h) => [h.nid, h]));
  const triage = details.records.map((r) => {
    const base = { nid: r.nid, title: r.title };
    const row = keptByNid.get(r.nid);
    if (row) {
      const h = heldNids.get(r.nid);
      const reason = h
        ? `Education ${row.instrument.type}; held (missing ${h.missing.join(' and ')}), see held/${country}.json.`
        : `Education ${row.instrument.type}; listed as ${idFor(row)}.`;
      return { ...base, decision: 'keep', reason };
    }
    if (dup[r.nid]) {
      const [target, reason] = dup[r.nid];
      // A number points at another kept SITEAL record (a duplicate inside SITEAL itself).
      const duplicateOf = typeof target === 'number' ? idFor(keptByNid.get(target)) : target;
      return { ...base, decision: 'duplicate', reason, duplicateOf };
    }
    if (drop[r.nid]) {
      const [category, reason] = drop[r.nid];
      if (!DROP_CATEGORIES.includes(category)) throw new Error(`nid ${r.nid}: unknown drop category ${category}`);
      return { ...base, decision: 'drop', category, reason };
    }
    throw new Error(`untriaged nid ${r.nid}`);
  });

  const ids = [...kept, ...gaps].map(idFor);
  if (new Set(ids).size !== ids.length) throw new Error('duplicate ids');

  for (const [sub, data] of [['triage', triage], ['entries', entries], ['gaps', gapEntries], ['held', held]]) {
    await mkdir(path.dirname(research(sub)), { recursive: true });
    await writeFile(research(sub), JSON.stringify(data, null, 2) + '\n');
  }
  const count = (f) => triage.filter(f).length;
  const heldBy = (field) => held.filter((h) => h.missing.includes(field)).length;
  console.log({
    candidates: triage.length,
    keep: count((t) => t.decision === 'keep'),
    duplicate: count((t) => t.decision === 'duplicate'),
    drop: count((t) => t.decision === 'drop'),
    dropByCategory: Object.fromEntries(DROP_CATEGORIES.map((c) => [c, count((t) => t.category === c)])),
    entries: entries.length,
    gaps: gapEntries.length,
    held: held.length,
    heldMissingYearUrl: heldBy('yearUrl'),
    heldMissingStatusUrl: heldBy('statusUrl'),
  });
}
