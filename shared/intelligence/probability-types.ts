/**
 * Probability foundation interfaces.
 * Contracts only — no probability engine implementation.
 */

export type PossibleCause = {
  id: string;
  description: string;
  category: string;
  linkedCapabilityIds: string[];
  evidenceIds?: string[];
};

export type ProbabilityScore = {
  causeId: string;
  probability: number;
  confidence: number;
  rank: number;
};

export type EvidenceWeight = {
  evidenceId: string;
  source: string;
  weight: number;
  description: string;
};

export type ProbabilityExplanation = {
  possibleCauses: PossibleCause[];
  scores: ProbabilityScore[];
  evidenceWeights: EvidenceWeight[];
  primaryCauseId: string | null;
  summary: string;
};

export type ProbabilityProviderResult = {
  explanation: ProbabilityExplanation;
  modelVersion?: string;
};

export type ProbabilityProvider = {
  id: string;
  title: string;
  supportedCapabilityIds: string[];
  /** Future: returns probability analysis for capability context */
  provide?: (capabilityIds: string[]) => ProbabilityProviderResult | null;
};
