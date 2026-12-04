import type { EvidenceDisplay, EvidenceQuality, PolicyLayer } from '@/types/policy';
import type { Dictionary } from '@/i18n/en';

// The display rule (data does not change): an institution, framework law or
// plan whose search found no evaluation shows "Not an impact-evaluation
// target", since founding a body, setting rules or planning is not what an
// impact evaluation estimates. Ratings show in every layer; "not-reviewed"
// and every program keep their labels.
export function evidenceDisplay(policy: {
  evidenceQuality: EvidenceQuality;
  layer: PolicyLayer;
}): EvidenceDisplay {
  return policy.evidenceQuality === 'none' && policy.layer !== 'program' ? 'not-target' : policy.evidenceQuality;
}

// Single source of truth for evidence styling, drawn by EvidenceMeter: four
// segments (low, emerging, moderate, high) filled up to the rating in that
// rating's color. "none" draws four empty outlined segments, "not-reviewed"
// four baseline ticks, and "not-target" one hairline across the meter's
// middle (nothing to measure), so none of them reads as a low score.
export type EvidenceMeterStyle = {
  filled: 0 | 1 | 2 | 3 | 4;
  fillClass: string;
  empty: 'outline' | 'tick' | 'rule';
};

export const EVIDENCE_METER: Record<EvidenceDisplay, EvidenceMeterStyle> = {
  high: { filled: 4, fillClass: 'fill-evidence-high', empty: 'outline' },
  moderate: { filled: 3, fillClass: 'fill-evidence-moderate', empty: 'outline' },
  emerging: { filled: 2, fillClass: 'fill-evidence-emerging', empty: 'outline' },
  low: { filled: 1, fillClass: 'fill-evidence-low', empty: 'outline' },
  none: { filled: 0, fillClass: '', empty: 'outline' },
  'not-target': { filled: 0, fillClass: '', empty: 'rule' },
  'not-reviewed': { filled: 0, fillClass: '', empty: 'tick' },
};

// The evidence sort, strongest first: the ratings, then "No evaluation found"
// (a program someone searched for), then "Not an impact-evaluation target",
// then "Not reviewed" (nobody has looked).
export const EVIDENCE_RANK: Record<EvidenceDisplay, number> = {
  high: 6,
  moderate: 5,
  emerging: 4,
  low: 3,
  none: 2,
  'not-target': 1,
  'not-reviewed': 0,
};

// "High evidence" ("Evidencia alta"), but "No evaluation found", "Not an
// impact-evaluation target" and "Not reviewed" stand alone. The phrases live
// in the dictionary.
export function evidencePhrase(state: EvidenceDisplay, t: Dictionary) {
  return t.labels.evidencePhrase[state];
}
