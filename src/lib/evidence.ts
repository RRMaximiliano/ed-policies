import { EVIDENCE_QUALITY_LABELS, EvidenceQuality } from '@/types/policy';

// Single source of truth for evidence label styling. Text-only, no chip
// chrome: the color scale carries the meaning (strong green -> weak gray).
export const EVIDENCE_BADGE_CLASSES: Record<EvidenceQuality, string> = {
  high: 'text-evidence-high',
  moderate: 'text-evidence-moderate',
  emerging: 'text-evidence-emerging',
  low: 'text-evidence-low',
  none: 'text-evidence-none',
  'not-reviewed': 'text-muted-foreground',
};

// "High evidence", but "Not yet evaluated" and "Not reviewed" stand alone.
export function evidencePhrase(quality: EvidenceQuality) {
  const label = EVIDENCE_QUALITY_LABELS[quality];
  return quality === 'none' || quality === 'not-reviewed' ? label : `${label} evidence`;
}
