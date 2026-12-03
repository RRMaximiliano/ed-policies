import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterPolicies, startedIn } from '../../src/lib/filterPolicies.ts';
import { buildYearChart } from '../../src/lib/yearChart.ts';

const ALL_YEARS = [1876, 2026];

function filters(overrides = {}) {
  return {
    countries: [],
    policyTypes: [],
    affectedPopulations: [],
    evidenceQuality: [],
    instrumentTypes: [],
    activeOnly: false,
    yearRange: ALL_YEARS,
    ...overrides,
  };
}

function entry(id, overrides = {}) {
  return {
    id,
    country: 'peru',
    policyTypes: ['school-feeding'],
    affectedPopulations: ['primary-students'],
    evidenceQuality: 'not-reviewed',
    isActive: false,
    yearStart: 2001,
    yearEnd: null,
    studyCount: null,
    ...overrides,
  };
}

const ids = (list) => list.map((policy) => policy.id);

test('the year range keeps policies by start year, both ends included', () => {
  const policies = [
    entry('before', { yearStart: 1999, yearEnd: 2010 }),
    entry('first', { yearStart: 2000 }),
    entry('last', { yearStart: 2004, yearEnd: 2020 }),
    entry('after', { yearStart: 2005 }),
  ];
  assert.deepEqual(ids(filterPolicies(policies, filters({ yearRange: [2000, 2004] }))), [
    'first',
    'last',
  ]);
});

test('a policy that ran through the range but started before it is not listed', () => {
  // The old overlap rule listed it; the chart counts it in its start period.
  const ongoing = entry('ongoing', { yearStart: 1990, yearEnd: 2015, isActive: false });
  assert.equal(startedIn(ongoing, [2000, 2004]), false);
  assert.deepEqual(filterPolicies([ongoing], filters({ yearRange: [2000, 2004] })), []);
});

test('without a year range every year passes and the other filters still apply', () => {
  const policies = [
    entry('peru-old', { yearStart: 1950 }),
    entry('chile-new', { country: 'chile', yearStart: 2002 }),
  ];
  const narrowed = filters({ countries: ['peru'], yearRange: [2000, 2004] });
  const anyYear = { ...narrowed, yearRange: undefined };
  assert.deepEqual(ids(filterPolicies(policies, anyYear)), ['peru-old']);
  assert.deepEqual(ids(filterPolicies(policies, narrowed)), []);
});

test('the other filters still apply', () => {
  const policies = [
    entry('match', { isActive: true, evidenceQuality: 'moderate' }),
    entry('inactive', { evidenceQuality: 'moderate' }),
    entry('unrated', { isActive: true }),
  ];
  const narrowed = filters({ activeOnly: true, evidenceQuality: ['moderate'] });
  assert.deepEqual(ids(filterPolicies(policies, narrowed)), ['match']);
});

test('a selected bar lists exactly the policies the bar counts', () => {
  const years = [1876, 1880, 1999, 2000, 2002, 2004, 2004, 2005, 2019, 2024, 2026];
  const policies = years.map((yearStart, index) =>
    entry(`p${index}`, { yearStart, studyCount: index % 3 === 0 ? 2 : null })
  );
  const chart = buildYearChart(policies, ALL_YEARS);
  for (const period of chart.periods) {
    const listed = filterPolicies(policies, filters({ yearRange: [period.start, period.end] }));
    assert.equal(listed.length, period.total, `${period.start}-${period.end}`);
    assert.equal(
      listed.filter((policy) => (policy.studyCount ?? 0) > 0).length,
      period.evaluated,
      `${period.start}-${period.end} evaluated`
    );
  }
  assert.equal(
    chart.periods.reduce((sum, period) => sum + period.total, 0),
    policies.length
  );
});

test('periods align to multiples of five and are cut to the bounds', () => {
  const { periods } = buildYearChart([], ALL_YEARS);
  assert.deepEqual(periods[0], { start: 1876, end: 1879, total: 0, evaluated: 0 });
  assert.deepEqual(periods[1].start, 1880);
  assert.deepEqual(periods.at(-1), { start: 2025, end: 2026, total: 0, evaluated: 0 });
});

test('a policy that starts after the last year is in no bar', () => {
  const { periods } = buildYearChart([entry('future', { yearStart: 2028 })], ALL_YEARS);
  assert.equal(periods.reduce((sum, period) => sum + period.total, 0), 0);
});

test('the axis fits small and large counts', () => {
  const few = buildYearChart([entry('a'), entry('b'), entry('c')], ALL_YEARS);
  assert.deepEqual(few.ticks, [4, 3, 2, 1, 0]);
  const many = buildYearChart(
    Array.from({ length: 253 }, (_, index) => entry(`p${index}`, { yearStart: 2021 })),
    ALL_YEARS
  );
  assert.equal(many.max, 280);
  assert.ok(many.max >= 253);
});
