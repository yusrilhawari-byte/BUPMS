/**
 * Engineering assumption foundation interfaces.
 * Assumptions must never be declared inside UI components.
 */

export type AssumptionCategory =
  | "thermodynamic"
  | "operating-condition"
  | "measurement"
  | "material-property"
  | "calculation-limitation"
  | "environmental"
  | "other";

export type AssumptionValidity = "valid" | "approximate" | "limited" | "invalid";

export type EngineeringAssumption = {
  id: string;
  category: AssumptionCategory;
  statement: string;
  validity: AssumptionValidity;
  impact: "low" | "medium" | "high";
  source: string;
  notes?: string;
};

export type AssumptionSet = {
  capabilityId: string;
  assumptions: EngineeringAssumption[];
  summary: string;
  lastReviewed?: string;
};

export type AssumptionProvider = {
  id: string;
  title: string;
  supportedCapabilityIds: string[];
  /** Future: returns assumptions for a capability */
  provide?: (capabilityId: string) => AssumptionSet | null;
};
