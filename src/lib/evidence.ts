import { EvidenceQuality } from '@/types/policy';

// Single source of truth for evidence label styling. Text-only, no chip
// chrome: the color scale carries the meaning (strong green -> weak gray).
export const EVIDENCE_BADGE_CLASSES: Record<EvidenceQuality, string> = {
  high: 'text-evidence-high',
  moderate: 'text-evidence-moderate',
  emerging: 'text-evidence-emerging',
  low: 'text-evidence-low',
  none: 'text-evidence-none',
};
