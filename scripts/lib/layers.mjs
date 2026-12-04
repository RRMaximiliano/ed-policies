// Policy layers live in src/data/layers.json ({ "<policy id>": "<layer>" }),
// apart from policies.json so the research scripts that rewrite entries never
// drop them. These helpers attach them for the generated catalogs and the
// downloads; src/data/catalog.ts does the same for the English pages.
// scripts/validate-policies.mjs checks that every entry has exactly one.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const LAYERS = ['institution', 'framework', 'plan', 'program'];

export function loadLayers(root) {
  return JSON.parse(readFileSync(join(root, 'src/data/layers.json'), 'utf8'));
}

/** Each entry with its `layer`. Throws on an entry without a valid one. */
export function withLayers(policies, layers) {
  const missing = policies.filter((p) => !LAYERS.includes(layers[p.id])).map((p) => p.id);
  if (missing.length > 0) {
    throw new Error(
      `src/data/layers.json has no valid layer for ${missing.length} entries: ${missing.slice(0, 5).join(', ')}${missing.length > 5 ? ', ...' : ''}`,
    );
  }
  return policies.map((p) => ({ ...p, layer: layers[p.id] }));
}
