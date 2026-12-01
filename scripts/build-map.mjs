// Builds src/data/lac-map.json: one projected SVG path per catalog country,
// plus neighbors drawn as context, so no geo library ships to the browser.
//
//   node scripts/build-map.mjs
//
// Shapes come from Natural Earth 110m via world-atlas. Rerun after adding a
// country to the Country type in src/types/policy.ts; the script fails if a
// catalog country has no ISO code below. A country too small to have a 110m
// polygon (Barbados) is drawn as a circle at its centroid, listed in MARKERS,
// so the map component treats it like any other shape.

import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { geoAzimuthalEqualArea, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const world = require('world-atlas/countries-110m.json');

const root = new URL('..', import.meta.url);
const outFile = new URL('src/data/lac-map.json', root);

// ISO 3166-1 numeric codes, as world-atlas keys its features.
const ISO_BY_SLUG = {
  argentina: '032',
  bahamas: '044',
  barbados: '052',
  belize: '084',
  bolivia: '068',
  brazil: '076',
  chile: '152',
  colombia: '170',
  'costa-rica': '188',
  cuba: '192',
  'dominican-republic': '214',
  ecuador: '218',
  'el-salvador': '222',
  guatemala: '320',
  guyana: '328',
  haiti: '332',
  honduras: '340',
  jamaica: '388',
  mexico: '484',
  nicaragua: '558',
  panama: '591',
  paraguay: '600',
  peru: '604',
  suriname: '740',
  'trinidad-and-tobago': '780',
  uruguay: '858',
  venezuela: '862',
};

// Centroids, as [longitude, latitude], of catalog countries with no 110m
// polygon in world-atlas.
const MARKERS = {
  barbados: [-59.56, 13.18],
};

// Marker radius in viewBox units, about the size of Trinidad at this scale.
const MARKER_RADIUS = 2.5;

// Neighbors drawn as unlabeled context: the United States, French Guiana (a
// France polygon), Puerto Rico and the Falkland Islands.
const CONTEXT_ISO = ['840', '250', '630', '238'];

// Only polygons inside this box count as context, which drops mainland France.
const CONTEXT_BOX = { west: -125, east: -25, south: -60, north: 35 };

const WIDTH = 400;
const PAD = 4;

const catalogCountries = readCatalogCountries();
const missing = catalogCountries.filter((slug) => !ISO_BY_SLUG[slug]);
if (missing.length > 0) {
  throw new Error(`No ISO code for ${missing.join(', ')}. Add them to ISO_BY_SLUG.`);
}

const features = feature(world, world.objects.countries).features;
const byId = new Map(features.map((f) => [f.id, f]));

const countryFeatures = catalogCountries.map((slug) => {
  const f = byId.get(ISO_BY_SLUG[slug]);
  if (f && MARKERS[slug]) throw new Error(`${slug} has a 110m shape; remove it from MARKERS`);
  if (f) return [slug, f];
  if (!MARKERS[slug]) {
    throw new Error(
      `world-atlas has no shape for ${slug} (${ISO_BY_SLUG[slug]}). Add its centroid to MARKERS.`
    );
  }
  return [
    slug,
    {
      type: 'Feature',
      id: ISO_BY_SLUG[slug],
      geometry: { type: 'Point', coordinates: MARKERS[slug] },
    },
  ];
});

const contextFeatures = CONTEXT_ISO.map((id) => byId.get(id))
  .filter(Boolean)
  .map(keepPolygonsInBox)
  .filter(Boolean);

// Equal-area, centered on the region, so Brazil and Mexico keep their sizes.
const projection = geoAzimuthalEqualArea().rotate([80, 12]);
projection.fitWidth(WIDTH - PAD * 2, {
  type: 'FeatureCollection',
  features: countryFeatures.map(([, f]) => f),
});

const fitted = geoPath(projection).bounds({
  type: 'FeatureCollection',
  features: countryFeatures.map(([, f]) => f),
});
const height = Math.ceil(fitted[1][1] - fitted[0][1] + PAD * 2);
const [tx, ty] = projection.translate();
projection.translate([tx - fitted[0][0] + PAD, ty - fitted[0][1] + PAD]);
projection.clipExtent([
  [0, 0],
  [WIDTH, height],
]);

const path = geoPath(projection).digits(1);

const countries = Object.fromEntries(
  countryFeatures
    .map(([slug, f]) => [slug, f.geometry.type === 'Point' ? circle(f) : path(f)])
    .sort(([a], [b]) => a.localeCompare(b))
);
const context = contextFeatures.map((f) => path(f)).filter(Boolean).join('');

writeFileSync(
  outFile,
  `${JSON.stringify({ viewBox: `0 0 ${WIDTH} ${height}`, countries, context }, null, 2)}\n`
);
console.log(
  `Wrote ${outFile.pathname}: ${Object.keys(countries).length} countries, viewBox 0 0 ${WIDTH} ${height}`
);

// A closed circle as path data, so a marker is a path like every country.
function circle(f) {
  const [x, y] = projection(f.geometry.coordinates).map((n) => Math.round(n * 10) / 10);
  const r = MARKER_RADIUS;
  return `M${x - r},${y}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0Z`;
}

function readCatalogCountries() {
  const source = readFileSync(new URL('src/types/policy.ts', root), 'utf8');
  const block = source.match(/export type Country =([^;]+);/);
  if (!block) throw new Error('Could not find the Country type in src/types/policy.ts');
  return [...block[1].matchAll(/'([a-z-]+)'/g)].map((m) => m[1]);
}

function keepPolygonsInBox(f) {
  const polygons =
    f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  const kept = polygons.filter((rings) => {
    const [lon, lat] = rings[0][0];
    return (
      lon >= CONTEXT_BOX.west &&
      lon <= CONTEXT_BOX.east &&
      lat >= CONTEXT_BOX.south &&
      lat <= CONTEXT_BOX.north
    );
  });
  // The United States reaches the box only along its southern border, so any
  // one of its polygons touching the box keeps the whole shape for clipping.
  if (f.id === '840') return f;
  if (kept.length === 0) return null;
  return { ...f, geometry: { type: 'MultiPolygon', coordinates: kept } };
}
