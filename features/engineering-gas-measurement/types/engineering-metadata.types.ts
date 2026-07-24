export type EngineeringMetadataConfidence = "high" | "medium" | "low";

/** Standard engineering metadata attached to every calculated gas parameter. */
export type EngineeringCalculationMetadata = {
  formula: string;
  variables: Record<string, number | string | null>;
  units: Record<string, string>;
  source: string;
  confidence: EngineeringMetadataConfidence;
  engineeringNotes: string;
  evidenceReference: string;
};

export type GasEvidenceChainStep = {
  id: string;
  label: string;
  value: string;
  unit: string;
  source: string;
  formula?: string;
  chainOrder: number;
};

export type GasEvidenceChain = {
  id: string;
  plantId: string;
  meterReference: string;
  steps: GasEvidenceChainStep[];
  traceabilitySummary: string;
};
