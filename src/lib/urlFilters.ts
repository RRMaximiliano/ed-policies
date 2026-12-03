import type { YearRange } from '@/lib/yearChart';

// Reading the home page filters from the URL and writing them back. A link can
// carry anything, so the URL is normalized once, where it is read: every part
// of the page (the store, the year chart, the filter line, the catalog) then
// sees the same filters, and none of them meets a value it cannot name.

/** The comma-separated values the page knows, each once, in the URL's order. */
export function parseList<T extends string>(value: string | null, known: readonly T[]): T[] {
  const values = value?.split(',') ?? [];
  return [...new Set(values)].filter((item): item is T => (known as readonly string[]).includes(item));
}

function parseYear(value: string | null): number | null {
  return value && /^\d{1,4}$/.test(value.trim()) ? Number(value) : null;
}

// A missing or malformed end opens to its bound, years outside the bounds are
// clamped to them, and a reversed range is swapped.
export function parseYearRange(
  start: string | null,
  end: string | null,
  [first, last]: YearRange
): YearRange {
  const clamp = (year: number) => Math.min(last, Math.max(first, year));
  const from = clamp(parseYear(start) ?? first);
  const to = clamp(parseYear(end) ?? last);
  return from <= to ? [from, to] : [to, from];
}

// A narrowed range writes both ends, so a shared link lists the same years
// after the catalog's bounds move. The full range writes neither.
export function yearRangeParams(
  [from, to]: YearRange,
  [first, last]: YearRange
): { yearStart: string; yearEnd: string } | null {
  return from === first && to === last ? null : { yearStart: String(from), yearEnd: String(to) };
}
