import { EvidenceQuality } from '@/types/policy';
import { EVIDENCE_METER, evidencePhrase } from '@/lib/evidence';
import type { Dictionary } from '@/i18n/en';

const SEGMENT = { width: 5, height: 10, gap: 2 };
const METER_WIDTH = SEGMENT.width * 4 + SEGMENT.gap * 3;

// The rating as a four-segment meter plus its label in sentence case. Resets
// the mono `meta` voice it often sits inside, since the label is Archivo.
// Takes the dictionary as a prop because server pages and client views both use it.
export function EvidenceMeter({
  quality,
  t,
  phrase = false,
  className = '',
}: {
  quality: EvidenceQuality;
  t: Dictionary;
  /** "High evidence" instead of "High". */
  phrase?: boolean;
  className?: string;
}) {
  const { filled, fillClass, empty } = EVIDENCE_METER[quality];

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap font-sans text-[0.8125rem] normal-case leading-none tracking-normal text-foreground ${className}`}
    >
      <svg
        width={METER_WIDTH}
        height={SEGMENT.height}
        viewBox={`0 0 ${METER_WIDTH} ${SEGMENT.height}`}
        aria-hidden
        className="shrink-0"
      >
        {[0, 1, 2, 3].map((index) => {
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
