#!/usr/bin/env node

import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

const catalogUrl = new URL('../src/data/policies.json', import.meta.url);
const outputUrl = new URL('../research/documented/studies-crossref.json', import.meta.url);
const userAgent = 'ed-policies-check/1.0';
const requestCache = new Map();

function normalize(value = '') {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/<[^>]+>/g, ' ')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function similarity(left, right) {
  const leftWords = new Set(normalize(left).split(' ').filter(Boolean));
  const rightWords = new Set(normalize(right).split(' ').filter(Boolean));
  const shared = [...leftWords].filter((word) => rightWords.has(word)).length;
  return leftWords.size && rightWords.size
    ? (2 * shared) / (leftWords.size + rightWords.size)
    : 0;
}

function normalizeDoi(value = '') {
  return value.replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '').trim().toLowerCase();
}

function crossrefCandidate(work) {
  return {
    provider: 'Crossref',
    doi: normalizeDoi(work.DOI) || null,
    title: work.title?.[0] ?? null,
    firstAuthorFamily: work.author?.[0]?.family ?? work.author?.[0]?.name ?? null,
    year: work.issued?.['date-parts']?.[0]?.[0] ?? null,
    source: work['container-title']?.[0] || work.publisher || null,
    containerTitle: work['container-title']?.[0] || null,
    url: work.URL ?? null,
    abstract: work.abstract ?? null,
  };
}

function openAlexCandidate(work) {
  const firstAuthor = work.authorships?.[0]?.author?.display_name;
  const positions = work.abstract_inverted_index;
  const abstract = positions && Object.entries(positions)
    .flatMap(([word, indexes]) => indexes.map((index) => [index, word]))
    .sort(([left], [right]) => left - right)
    .map(([, word]) => word)
    .join(' ');
  return {
    provider: 'OpenAlex',
    doi: normalizeDoi(work.doi ?? '') || null,
    title: work.title ?? null,
    firstAuthorFamily: firstAuthor?.split(/\s+/).at(-1) ?? null,
    year: work.publication_year ?? null,
    source: work.primary_location?.source?.display_name ?? null,
    url: work.primary_location?.landing_page_url ?? work.id ?? null,
    abstract: abstract || null,
  };
}

async function request(url, parse) {
  if (requestCache.has(url)) return requestCache.get(url);

  let result;
  for (const pause of [150, 1000]) {
    await delay(pause);
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': userAgent, Accept: 'application/json' },
        signal: AbortSignal.timeout(10000),
      });
      if (response.ok) {
        result = { url, httpStatus: response.status, candidates: parse(await response.json()) };
        break;
      }
      result = { url, httpStatus: response.status, candidates: [] };
    } catch (error) {
      result = { url, httpStatus: null, error: error.message, candidates: [] };
    }
  }

  requestCache.set(url, result);
  return result;
}

function score(citation, candidate, firstAuthor) {
  const title = similarity(citation.title, candidate.title ?? '');
  const family = normalize(candidate.firstAuthorFamily ?? '');
  const authors = normalize(firstAuthor);
  const author = Boolean(family && ` ${authors} `.includes(` ${family} `));
  const year = Number.isInteger(candidate.year) && Math.abs(citation.year - candidate.year) <= 1;
  const source = similarity(citation.journal ?? citation.source, candidate.source ?? '');
  return { title, author, year, source, total: 0.65 * title + 0.2 * Number(author) + 0.1 * Number(year) + 0.05 * source };
}

async function check(citation) {
  const doi = normalizeDoi(citation.doi);
  const firstAuthor = citation.authors.split(/\s*(?:;|&|\band\b|\bet al\.?\b)\s*/i)[0].trim();
  const doiLookup = doi
    ? await request(`https://api.crossref.org/works/${encodeURIComponent(doi)}`,
        (body) => [crossrefCandidate(body.message)])
    : null;
  const resolved = doiLookup?.candidates[0];
  const doiScore = resolved ? score(citation, resolved, firstAuthor) : null;
  const searches = [];
  if (!doiScore || doiScore.title < 0.8 || !doiScore.author || !doiScore.year) {
    const bibliographic = new URLSearchParams({
      'query.bibliographic': `${citation.title} ${firstAuthor} ${citation.year}`,
      rows: '3',
    });
    const title = new URLSearchParams({ search: citation.title, 'per-page': '3' });
    searches.push(await request(`https://api.crossref.org/works?${bibliographic}`,
      (body) => body.message.items.map(crossrefCandidate)));
    searches.push(await request(`https://api.openalex.org/works?${title}`,
      (body) => body.results.map(openAlexCandidate)));
  }

  const ranked = [...(doiLookup?.candidates ?? []), ...searches.flatMap((search) => search.candidates)]
    .map((candidate) => ({ ...candidate, score: score(citation, candidate, firstAuthor) }))
    .sort((left, right) => right.score.total - left.score.total);
  const bestCandidate = ranked.find(({ score }) => score.title >= 0.75
    || (score.title >= 0.55 && score.author && score.year)) ?? null;
  const disagreements = [];
  let status = 'NOT_FOUND';
  if (bestCandidate) {
    const { score } = bestCandidate;
    if (score.title < 0.8) disagreements.push('title');
    if (!score.author) disagreements.push('firstAuthorFamily');
    if (!score.year) disagreements.push('year');
    if (doi && bestCandidate.doi !== doi && (!resolved || doiScore.title < 0.75)) {
      disagreements.push('doi');
    }
    if (disagreements.length) status = 'PARTIAL';
    else status = !doi && bestCandidate.doi ? 'NO_DOI_FOUND_LIKELY' : 'MATCH';
  } else if (resolved) {
    disagreements.push('doi');
  }

  return {
    status,
    disagreements,
    doiResolves: doiLookup ? Boolean(resolved) : null,
    doiLookup,
    searches,
    bestCandidate,
  };
}

const catalog = JSON.parse(await readFile(catalogUrl, 'utf8'));
const commit = execFileSync('git', ['rev-parse', 'HEAD'], {
  cwd: new URL('..', import.meta.url),
  encoding: 'utf8',
}).trim();
const results = [];
for (const policy of catalog.filter(({ entryType }) => entryType === 'documented')) {
  for (const [kind, citations] of [
    ['evaluation', policy.evaluations ?? []],
    ['reference', policy.keyReferences ?? []],
  ]) {
    for (const [index, citation] of citations.entries()) {
      const result = await check(citation);
      results.push({ id: policy.id, kind, index, citation, ...result });
    }
  }
}

await mkdir(new URL('.', outputUrl), { recursive: true });
await writeFile(outputUrl, JSON.stringify({ commit, checkedAt: new Date().toISOString(), results }, null, 2) + '\n');
console.info(`Checked ${results.length} citations.`);
