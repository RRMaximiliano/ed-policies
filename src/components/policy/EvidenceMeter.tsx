import type { EvidenceDisplay } from '@/types/policy';
import { EVIDENCE_METER, evidencePhrase } from '@/lib/evidence';
import type { Dictionary } from '@/i18n/en';

const SEGMENT = { width: 5, height: 10, gap: 2 };
const METER_WIDTH = SEGMENT.width * 4 + SEGMENT.gap * 3;

// The evidence as a four-segment meter plus its label in sentence case. Resets
// the mono `meta` voice it often sits inside, since the label is Archivo.
// Takes the dictionary as a prop because server pages and client views both use it.
// `quality` is the display state: pass evidenceDisplay(policy), not the rating.
export function EvidenceMeter({
  quality,
  t,
  phrase = false,
  wrap = false,
  className = '',
}: {
  quality: EvidenceDisplay;
  t: Dictionary;
  /** "High evidence" instead of "High". */
  phrase?: boolean;
  /**
   * Let the label wrap beside the meter, for narrow columns (table, cards,
   * index rows) where "Not an impact-evaluation target" would overflow.
   */
  wrap?: boolean;
  className?: string;
}) {
  const { filled, fillClass, empty } = EVIDENCE_METER[quality];
  const layout = wrap ? 'items-start leading-tight' : 'items-center whitespace-nowrap leading-none';

  return (
    <span
      className={`inline-flex gap-2 font-sans text-[0.8125rem] normal-case tracking-normal text-foreground ${layout} ${className}`}
    >
      <svg
        width={METER_WIDTH}
        height={SEGMENT.height}
        viewBox={`0 0 ${METER_WIDTH} ${SEGMENT.height}`}
        aria-hidden
        className={wrap ? 'mt-[0.1875rem] shrink-0' : 'shrink-0'}
      >
        {empty === 'rule' ? (
          <rect x={0} y={(SEGMENT.height - 1) / 2} width={METER_WIDTH} height={1} className="fill-meter-empty" />
        ) : [0, 1, 2, 3].map((index) => {
          const x = index * (SEGMENT.width + SEGMENT.gap);
          if (index < filled) {
            return (
              <rect key={index} x={x} y={0} width={SEGMENT.width} height={SEGMENT.height} className={fillClass} />
            );
          }
          if (empty === 'tick') {
            return (
              <rect key={index} x={x} y={SEGMENT.height - 2} width={SEGMENT.width} height={2} className="fill-meter-empty" />
            );
          }
          return (
            <rect
              key={index}
              x={x + 0.5}
              y={0.5}
              width={SEGMENT.width - 1}
              height={SEGMENT.height - 1}
              className="fill-none stroke-meter-empty"
            />
          );
        })}
      </svg>
      {phrase ? evidencePhrase(quality, t) : t.labels.evidence[quality]}
    </span>
  );
}
