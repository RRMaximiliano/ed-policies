'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { useT } from '@/i18n/context';
import { formatCount } from '@/lib/format';
import { buildYearChart, periodCoverage, type YearRange } from '@/lib/yearChart';
import type { PolicyIndexEntry } from '@/types/policy';

const selectLine =
  'meta cursor-pointer border-b border-border bg-transparent pb-1 text-foreground hover:border-muted-foreground';

// The home page's second index from lg up: policies by start year in
// five-year bars, the part with evaluation studies in the accent. Selecting a
// bar, or dragging across bars, sets the start-year filter, so the catalog
// below lists exactly the policies the selected bars count. The bars count
// the catalog's other filters and search, not its years. A range typed in
// the selects, or read from a link, can start or end inside a bar: that bar
// is partly selected, and draws solid only the part the catalog lists. Every
// count the chart gives about the selection comes from the catalog's list.
export function YearChart({
  policies,
  listed,
  bounds,
  range,
  onChange,
}: {
  /** The policies every filter but the year range keeps. */
  policies: PolicyIndexEntry[];
  /** The catalog's list: the policies every filter keeps, the year range too. */
  listed: PolicyIndexEntry[];
  /** The widest range: the catalog's earliest to latest year. */
  bounds: YearRange;
  /** The year range, already within the bounds (src/lib/urlFilters.ts). */
  range: YearRange;
  onChange: (range: YearRange) => void;
}) {
  const t = useT();
  const [firstYear, lastYear] = bounds;
  const [start, end] = range;
  const { periods, max, ticks } = useMemo(() => buildYearChart(policies, bounds), [policies, bounds]);
  const listedPeriods = useMemo(() => buildYearChart(listed, bounds).periods, [listed, bounds]);
  const years = useMemo(
    () => Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index),
    [firstYear, lastYear]
  );
  const [tabStop, setTabStop] = useState(periods.length - 1);
  const [focus, setFocus] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [brush, setBrush] = useState<{ anchor: number; edge: number } | null>(null);
  const dragEvents = useRef<AbortController | null>(null);
  const keyboardAnchor = useRef<number | null>(null);
  const buttons = useRef(new Map<number, HTMLButtonElement>());
  const hasRange = start !== firstYear || end !== lastYear;
  const inspected = brush?.edge ?? hover ?? focus;
  const divisions = ticks.length - 1;

  useEffect(() => () => dragEvents.current?.abort(), []);

  function coverageOf(index: number) {
    return hasRange ? periodCoverage(periods[index], range) : 'none';
  }

  function describePeriod(index: number) {
    const { start, end, total, evaluated } = periods[index];
    const counts = t.years.periodCounts(
      t.years.range(start, end),
      formatCount(total, t),
      formatCount(evaluated, t),
      t.common.policies(total)
    );
    return coverageOf(index) === 'part'
      ? t.years.partlyListed(counts, formatCount(listedPeriods[index].total, t))
      : counts;
  }

  function selectPeriods(anchor: number, edge: number) {
    onChange([periods[Math.min(anchor, edge)].start, periods[Math.max(anchor, edge)].end]);
  }

  function onBarKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = {
      ArrowLeft: Math.max(0, index - 1),
      ArrowRight: Math.min(periods.length - 1, index + 1),
      Home: 0,
      End: periods.length - 1,
    }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    if (event.shiftKey) {
      keyboardAnchor.current ??= index;
      selectPeriods(keyboardAnchor.current, next);
    } else {
      keyboardAnchor.current = null;
    }
    setHover(null);
    buttons.current.get(next)?.focus();
  }

  function periodAt(x: number, { left, width }: DOMRect) {
    const index = Math.floor(((x - left) / width) * periods.length);
    return Math.min(periods.length - 1, Math.max(0, index));
  }

  function beginBrush(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !event.isPrimary) return;
    const { pointerId } = event;
    const plot = event.currentTarget.getBoundingClientRect();
    const anchor = periodAt(event.clientX, plot);
    dragEvents.current?.abort();
    const controller = new AbortController();
    dragEvents.current = controller;
    const listeners = { signal: controller.signal };
    keyboardAnchor.current = null;
    setBrush({ anchor, edge: anchor });

    function finishBrush() {
      controller.abort();
      dragEvents.current = null;
      setBrush(null);
    }

    window.addEventListener('pointermove', (move) => {
      if (move.pointerId !== pointerId) return;
      const edge = periodAt(move.clientX, plot);
      setBrush((current) => (current?.edge === edge ? current : { anchor, edge }));
    }, listeners);
    window.addEventListener('pointerup', (up) => {
      if (up.pointerId !== pointerId) return;
      const edge = periodAt(up.clientX, plot);
      selectPeriods(anchor, edge);
      setTabStop(edge);
      if (up.pointerType === 'mouse') buttons.current.get(edge)?.focus({ preventScroll: true });
      finishBrush();
    }, listeners);
    window.addEventListener('pointercancel', (cancel) => {
      if (cancel.pointerId === pointerId) finishBrush();
    }, listeners);
    window.addEventListener('blur', finishBrush, listeners);
  }

  return (
    <section id="years" aria-labelledby="years-heading" className="shell-wide scroll-mt-6 pb-10">
      <div className="border-t border-border pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          {/* Focusable from script only: choosing a country moves focus here. */}
          <h2 id="years-heading" tabIndex={-1} className="text-[1.75rem] text-foreground">
            {t.years.heading}
          </h2>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden className="h-2.5 w-2.5 bg-muted-foreground" />
              {t.years.legendAll}
            </span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden className="h-2.5 w-2.5 bg-accent" />
              {t.years.legendStudies}
            </span>
            <span className="meta text-2xs">{t.years.period}</span>
          </p>
        </div>
        <p className="mt-2 max-w-[80ch] text-[0.9375rem] text-muted-foreground">{t.years.note}</p>

        <figure aria-labelledby="years-heading" className="mt-6">
          <div className="grid grid-cols-[3ch_minmax(0,1fr)] gap-x-3">
            <div aria-hidden className="relative">
              {ticks.map((value, index) => (
                <span
                  key={value}
                  className="meta absolute right-0 -translate-y-1/2 text-2xs text-muted-foreground"
                  style={{ top: `${(100 * index) / divisions}%` }}
                >
                  {formatCount(value, t)}
                </span>
              ))}
            </div>
            <div
              className="relative isolate h-[13.75rem] touch-pan-y select-none"
              onPointerDown={beginBrush}
              onPointerMove={(event) => {
                if (!dragEvents.current && event.pointerType === 'mouse') {
                  setHover(periodAt(event.clientX, event.currentTarget.getBoundingClientRect()));
                }
              }}
              onPointerLeave={() => setHover(null)}
            >
              <svg
                aria-hidden
                className="pointer-events-none absolute inset-0 block h-full w-full overflow-visible"
                viewBox={`0 0 ${periods.length} ${max}`}
                preserveAspectRatio="none"
              >
                {ticks.map((tick) => (
                  <path
                    key={tick}
                    d={`M0 ${max - tick}H${periods.length}`}
                    className="stroke-border"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
                {periods.map((period, index) => {
                  // While dragging, the bars under the brush; otherwise the
                  // bars the range covers. A partly covered bar is faded with
                  // its listed part solid on top.
                  const coverage = brush
                    ? index >= Math.min(brush.anchor, brush.edge) &&
                      index <= Math.max(brush.anchor, brush.edge)
                      ? 'all'
                      : 'none'
                    : hasRange
                      ? coverageOf(index)
                      : 'all';
                  const isInspected = inspected === index;
                  const fill = isInspected ? 'fill-foreground' : 'fill-muted-foreground';
                  const bar = (total: number, evaluated: number) => (
                    <>
                      <rect x={index + 0.19} y={max - total} width={0.62} height={total} className={fill} />
                      <rect
                        x={index + 0.19}
                        y={max - evaluated}
                        width={0.62}
                        height={evaluated}
                        className="fill-accent"
                      />
                    </>
                  );
                  return (
                    <g key={period.start}>
                      <g opacity={coverage === 'all' ? 1 : isInspected ? 0.6 : 0.3}>
                        {bar(period.total, period.evaluated)}
                      </g>
                      {coverage === 'part' &&
                        bar(listedPeriods[index].total, listedPeriods[index].evaluated)}
                    </g>
                  );
                })}
              </svg>
              <div
                role="group"
                aria-labelledby="years-heading"
                aria-describedby="years-help years-keys"
                className="absolute inset-0 flex"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) keyboardAnchor.current = null;
                }}
              >
                {periods.map((period, index) => (
                  <button
                    key={period.start}
                    ref={(node) => {
                      if (node) buttons.current.set(index, node);
                      else buttons.current.delete(index);
                    }}
                    type="button"
                    tabIndex={index === tabStop ? 0 : -1}
                    aria-label={describePeriod(index)}
                    aria-pressed={
                      { all: true, part: 'mixed' as const, none: false }[coverageOf(index)]
                    }
                    className="min-w-0 flex-1 cursor-crosshair [--focus-offset:-2px]"
                    onFocus={() => {
                      setTabStop(index);
                      setFocus(index);
                    }}
                    onBlur={() => setFocus(null)}
                    onKeyDown={(event) => onBarKeyDown(event, index)}
                    onClick={(event) => {
                      // Pointer selection commits on release, so dragging works too.
                      if (event.detail === 0) {
                        keyboardAnchor.current = null;
                        selectPeriods(index, index);
                      }
                    }}
                  />
                ))}
              </div>
            </div>
            <div aria-hidden className="relative col-start-2 mt-2 h-4">
              {periods.map((period, index) => {
                const isFirst = index === 0;
                const isLast = index === periods.length - 1;
                if (
                  !isFirst &&
                  !isLast &&
                  (period.start % 25 !== 0 ||
                    period.start - firstYear < 12 ||
                    lastYear - period.start < 12)
                )
                  return null;
                return (
                  <span
                    key={period.start}
                    className={`meta absolute text-2xs text-muted-foreground ${
                      isFirst ? '' : isLast ? '-translate-x-full' : '-translate-x-1/2'
                    }`}
                    style={{ left: `${isLast ? 100 : (100 * index) / periods.length}%` }}
                  >
                    {isLast ? lastYear : period.start}
                  </span>
                );
              })}
            </div>
          </div>
        </figure>

        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5 text-sm">
            <p id="years-help" className={hasRange ? 'sr-only' : 'text-muted-foreground'}>
              {t.years.help}
            </p>
            <p id="years-keys" className="sr-only">
              {t.years.keys}
            </p>
            <p role="status" className="text-foreground">
              {hasRange
                ? t.years.selected(start, end, listed.length, formatCount(listed.length, t))
                : null}
            </p>
            {hasRange && (
              <button
                type="button"
                onClick={() => onChange(bounds)}
                className="text-accent underline-offset-4 hover:underline"
              >
                {t.years.clear}
              </button>
            )}
          </div>
          <div role="group" aria-label={t.years.controls} className="flex items-baseline gap-4">
            <label className="flex items-baseline gap-1.5">
              <span className="meta text-2xs text-muted-foreground">{t.years.from}</span>
              <select
                value={start}
                onChange={(event) => onChange([Number(event.target.value), end])}
                className={selectLine}
              >
                {years
                  .filter((year) => year <= end)
                  .map((year) => (
                    <option key={year}>{year}</option>
                  ))}
              </select>
            </label>
            <label className="flex items-baseline gap-1.5">
              <span className="meta text-2xs text-muted-foreground">{t.years.to}</span>
              <select
                value={end}
                onChange={(event) => onChange([start, Number(event.target.value)])}
                className={selectLine}
              >
                {years
                  .filter((year) => year >= start)
                  .map((year) => (
                    <option key={year}>{year}</option>
                  ))}
              </select>
            </label>
          </div>
        </div>
        <p aria-hidden className="mt-1 min-h-5 text-xs leading-5 text-muted-foreground">
          {inspected === null ? null : describePeriod(inspected)}
        </p>
      </div>
    </section>
  );
}
