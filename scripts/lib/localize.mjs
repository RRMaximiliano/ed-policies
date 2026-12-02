// Builds the Spanish view of the catalog from src/data/translations/<lang>/*.json.
//
// A translation is used only when it passes scripts/check-translations.mjs for
// its entry: its `source` hash matches the current English text and every field
// is present. Otherwise the entry keeps its English text and is marked
// `untranslated`, so the page can say so. Names: in Spanish-speaking countries the
// translation's `name`, or the English `name` while there is no current
// translation (the page still shows the official `nameLocal` under it); elsewhere
// the official name (`nameLocal`) when there is one, else the English `name`.
// Study titles, authors, sources and instrument references stay as written.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SPANISH_SPEAKING, checkEntry } from '../check-translations.mjs';

/** Every translation for a language, keyed by policy id. A missing folder is no translations. */
export function loadTranslations(root, lang) {
  const dir = join(root, 'src/data/translations', lang);
  const out = new Map();
  if (!existsSync(dir)) return out;
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
    const data = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    for (const [id, translation] of Object.entries(data)) out.set(id, translation);
  }
  return out;
}

/** True when the translation is current for this entry and complete. */
export function isCurrent(policy, translation) {
  return Boolean(translation) && checkEntry(policy, translation).length === 0;
}

/** The name a Spanish page shows. `translation` is undefined unless it is current. */
export function spanishName(policy, translation) {
  if (SPANISH_SPEAKING.has(policy.country)) return translation ? translation.name : policy.name;
  return policy.nameLocal?.trim() || policy.name;
}

/** One entry as a Spanish page shows it. */
export function localizePolicy(policy, translation) {
  const current = isCurrent(policy, translation) ? translation : undefined;
  const name = spanishName(policy, current);
  if (!current) return { ...policy, name, untranslated: true };

  const record = { ...policy, name, summaryShort: current.summaryShort };
  if (policy.coverage) record.coverage = current.coverage;
  if (policy.entryType === 'documented') {
    record.summaryLong = current.summaryLong;
    record.objectives = current.objectives;
    record.mechanisms = current.mechanisms;
    record.impactSummary = current.impactSummary;
    record.keyOutcomes = (policy.keyOutcomes ?? []).map((outcome, i) => ({
      ...outcome,
      metric: current.keyOutcomes[i].metric,
      effect: current.keyOutcomes[i].effect,
    }));
    if (policy.evaluations) {
      record.evaluations = policy.evaluations.map((study, i) => ({ ...study, keyFinding: current.keyFindings[i] }));
    }
  }
  return record;
}

/** The whole catalog in one language, in catalog order, with a count of translated entries. */
export function localizeCatalog(policies, translations) {
  let translated = 0;
  const records = policies.map((policy) => {
    const record = localizePolicy(policy, translations.get(policy.id));
    if (!record.untranslated) translated += 1;
    return record;
  });
  return { records, translated };
}
