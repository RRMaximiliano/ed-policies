import { EVIDENCE_QUALITY_LABELS, EvidenceQuality } from '@/types/policy';
import { EVIDENCE_BADGE_CLASSES } from '@/lib/evidence';

export function EvidenceBadge({
  quality,
  suffix,
  className = '',
}: {
  quality: EvidenceQuality;
  suffix?: string;
  className?: string;
}) {
  return (
    <span className={`meta whitespace-nowrap ${EVIDENCE_BADGE_CLASSES[quality]} ${className}`}>
      {EVIDENCE_QUALITY_LABELS[quality]}
      {suffix ? ` ${suffix}` : ''}
    </span>
  );
}
