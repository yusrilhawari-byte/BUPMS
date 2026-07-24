/**
 * Engineering traceability foundation interfaces.
 * Links capabilities to formula and standard metadata.
 */

export type TraceabilitySource = {
  type: "standard" | "plant-benchmark" | "vendor" | "internal" | "simulation";
  id: string;
  label: string;
};

export type FormulaTraceabilityRecord = {
  formulaId: string;
  formulaName: string;
  standard: string;
  revision: string;
  source: string;
  referenceUrl: string | null;
  notes: string;
  variables?: string[];
  calculationLimitations?: string[];
};

export type TraceabilityChain = {
  capabilityId: string;
  formulaTraceability: FormulaTraceabilityRecord;
  assumptions: string[];
  references: TraceabilitySource[];
  auditTimestamp?: string;
};

export type TraceabilityProvider = {
  id: string;
  title: string;
  supportedCapabilityIds: string[];
  /** Future: returns traceability chain for a capability */
  provide?: (capabilityId: string) => TraceabilityChain | null;
};
