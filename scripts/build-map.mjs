// Builds src/data/lac-map.json: one projected SVG path per catalog country,
// plus neighbors drawn as context, so no geo library ships to the browser.
//
//   node scripts/build-map.mjs
//
// Shapes come from Natural Earth 110m via world-atlas. Rerun after adding a
// country to the Country type in src/types/policy.ts; the script fails if a
// catalog country has no ISO code below. A country too small to have a 110m
// polygon (Barbados and the Eastern Caribbean states) is drawn as a circle at
// its centroid, listed in MARKERS, so the map component treats it like any
// other shape. Where centroids sit too close for circles of this size, a
// marker moves a few units (MARKER_NUDGE); the script fails if any marker
// still touches another marker or a country shape.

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
  'antigua-and-barbuda': '028',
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
  dominica: '212',
  'dominican-republic': '214',
  ecuador: '218',
  'el-salvador': '222',
  grenada: '308',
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
  'saint-kitts-and-nevis': '659',
  'saint-lucia': '662',
  'saint-vincent-and-the-grenadines': '670',
  suriname: '740',
  'trinidad-and-tobago': '780',
  uruguay: '858',
  venezuela: '862',
};

// Centroids, as [longitude, latitude], of catalog countries with no 110m
// polygon in world-atlas.
const MARKERS = {
  'antigua-and-barbuda': [-61.8, 17.07],
  barbados: [-59.56, 13.18],
  dominica: [-61.36, 15.42],
  grenada: [-61.68, 12.12],
  'saint-kitts-and-nevis': [-62.75, 17.3],
  'saint-lucia': [-60.97, 13.9],
  'saint-vincent-and-the-grenadines': [-61.2, 13.25],
};

// Marker radius in viewBox units, about the size of Trinidad at this scale.
const MARKER_RADIUS = 2.5;

// Smallest clear space, in viewBox units, between a marker and any other
// marker or country shape.
const MARKER_GAP = 1.5;

// Offsets, as [dx, dy] in viewBox units, that pull apart markers whose
// centroids are closer than two radii plus the gap. Each stays within about
// three units (under 3px on the home page) of its centroid, so the arc of the
// Lesser Antilles keeps its shape and needs no leader lines.
const MARKER_NUDGE = {
  'saint-kitts-and-nevis': [-1.5, -1],
  'antigua-and-barbuda': [0.8, -0.3],
  'saint-lucia': [0.6, -1.3],
  'saint-vincent-and-the-grenadines': [0, 2],
  grenada: [-1.8, 1.8],
};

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
      properties: { slug },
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

const markerCenters = Object.fromEntries(
  countryFeatures
    .filter(([, f]) => f.geometry.type === 'Point')
    .map(([slug, f]) => {
      const [x, y] = projection(f.geometry.coordinates);
      const [dx, dy] = MARKER_NUDGE[slug] ?? [0, 0];
      return [slug, [round(x + dx), round(y + dy)]];
    })
);
checkMarkerSpacing();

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
  const [x, y] = markerCenters[f.properties.slug];
  const r = MARKER_RADIUS;
  return `M${x - r},${y}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0Z`;
}

function round(n) {
  return Math.round(n * 10) / 10;
}

// Fails the build if a marker overlaps another marker or comes within the gap
// of a country shape's outline (projected, before clipping).
function checkMarkerSpacing() {
  const clear = MARKER_RADIUS + MARKER_GAP;
  const markers = Object.entries(markerCenters);
  for (const [i, [a, pa]] of markers.entries()) {
    for (const [b, pb] of markers.slice(i + 1)) {
      const d = Math.hypot(pa[0] - pb[0], pa[1] - pb[1]);
      if (d < MARKER_RADIUS * 2 + MARKER_GAP) {
        throw new Error(`Markers ${a} and ${b} are ${d.toFixed(1)} apart. Adjust MARKER_NUDGE.`);
      }
    }
    for (const [slug, f] of countryFeatures) {
      if (f.geometry.type === 'Point') continue;
      const d = distanceToOutline(pa, f.geometry);
      if (d < clear) {
        throw new Error(`Marker ${a} is ${d.toFixed(1)} from ${slug}. Adjust MARKER_NUDGE.`);
      }
    }
  }
}

function distanceToOutline(point, geometry) {
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  let best = Infinity;
  for (const ring of polygons.flat()) {
    const projected = ring.map((c) => projection(c));
    for (let k = 1; k < projected.length; k += 1) {
      best = Math.min(best, distanceToSegment(point, projected[k - 1], projected[k]));
    }
  }
  return best;
}

function distanceToSegment([px, py], [ax, ay], [bx, by]) {
  const dx = bx - ax;
  const dy = by - ay;
  const length = dx * dx + dy * dy;
  const t = length === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / length));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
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
