import { EVIDENCE_QUALITY_LABELS, EvidenceQuality } from '@/types/policy';

// Single source of truth for evidence styling, drawn by EvidenceMeter: four
// segments (low, emerging, moderate, high) filled up to the rating in that
// rating's color. "none" draws four empty outlined segments and
// "not-reviewed" four baseline ticks, so neither reads as a low score.
export type EvidenceMeterStyle = {
  filled: 0 | 1 | 2 | 3 | 4;
  fillClass: string;
  empty: 'outline' | 'tick';
};

export const EVIDENCE_METER: Record<EvidenceQuality, EvidenceMeterStyle> = {
  high: { filled: 4, fillClass: 'fill-evidence-high', empty: 'outline' },
  moderate: { filled: 3, fillClass: 'fill-evidence-moderate', empty: 'outline' },
  emerging: { filled: 2, fillClass: 'fill-evidence-emerging', empty: 'outline' },
  low: { filled: 1, fillClass: 'fill-evidence-low', empty: 'outline' },
  none: { filled: 0, fillClass: '', empty: 'outline' },
  'not-reviewed': { filled: 0, fillClass: '', empty: 'tick' },
};

// "High evidence", but "No evaluation found" and "Not reviewed" stand alone.
export function evidencePhrase(quality: EvidenceQuality) {
  const label = EVIDENCE_QUALITY_LABELS[quality];
  return quality === 'none' || quality === 'not-reviewed' ? label : `${label} evidence`;
}
