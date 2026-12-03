import type { PolicyIndexEntry } from '@/types/policy';

export type YearRange = [start: number, end: number];

export interface YearPeriod {
  /** First and last year of the period, cut to the chart's bounds. */
  start: number;
  end: number;
  total: number;
  /** Policies with at least one evaluation study. */
  evaluated: number;
}

export interface YearChartData {
  periods: YearPeriod[];
  /** Top of the y axis, a round number at or above the tallest bar. */
  max: number;
  /** Y axis labels from the top down. */
  ticks: number[];
}

export const PERIOD_LENGTH = 5;
const AXIS_DIVISIONS = 4;

// Five-year periods of policies by start year, aligned to multiples of five
// (2000-2004, 2005-2009), the first and last cut to the bounds. A policy that
// started outside the bounds is left out, as the start-year filter leaves it
// out, so a bar's count is the number of rows its selection lists.
export function buildYearChart(
  policies: ReadonlyArray<Pick<PolicyIndexEntry, 'yearStart' | 'studyCount'>>,
  [firstYear, lastYear]: YearRange
): YearChartData {
  const firstPeriod = Math.floor(firstYear / PERIOD_LENGTH) * PERIOD_LENGTH;
  const periods: YearPeriod[] = Array.from(
    { length: Math.floor((lastYear - firstPeriod) / PERIOD_LENGTH) + 1 },
    (_, index) => {
      const start = firstPeriod + index * PERIOD_LENGTH;
      return {
        start: Math.max(firstYear, start),
        end: Math.min(lastYear, start + PERIOD_LENGTH - 1),
        total: 0,
        evaluated: 0,
      };
    }
  );

  for (const policy of policies) {
    if (policy.yearStart < firstYear || policy.yearStart > lastYear) continue;
    const period = periods[Math.floor((policy.yearStart - firstPeriod) / PERIOD_LENGTH)];
    period.total += 1;
    if ((policy.studyCount ?? 0) > 0) period.evaluated += 1;
  }

  // Axis steps of tens once the tallest bar passes 40; below that, whole
  // numbers, so one country's few policies still fill the chart.
  const peak = Math.max(1, ...periods.map((period) => period.total));
  const step =
    peak > AXIS_DIVISIONS * 10
      ? Math.ceil(peak / AXIS_DIVISIONS / 10) * 10
      : Math.ceil(peak / AXIS_DIVISIONS);

  return {
    periods,
    max: step * AXIS_DIVISIONS,
    ticks: Array.from({ length: AXIS_DIVISIONS + 1 }, (_, index) => (AXIS_DIVISIONS - index) * step),
  };
}

/** How much of a period a start-year range covers. */
export type PeriodCoverage = 'all' | 'part' | 'none';

// A bar is selected only when the range covers all of its years. A range that
// starts or ends inside a period covers part of it, and the catalog lists only
// that part of the bar's policies.
export function periodCoverage(
  period: Pick<YearPeriod, 'start' | 'end'>,
  [from, to]: YearRange
): PeriodCoverage {
  if (period.start >= from && period.end <= to) return 'all';
  if (period.start <= to && period.end >= from) return 'part';
  return 'none';
}
