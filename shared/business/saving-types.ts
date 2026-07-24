/**
 * Saving estimate foundation contracts.
 * Future ROI and recommendation engines consume these types.
 */

export type SavingCategory =
  | "fuel"
  | "energy"
  | "water"
  | "chemical"
  | "maintenance"
  | "labour"
  | "other";

export type SavingPeriod = "hourly" | "daily" | "monthly" | "annual";

export type SavingEstimate = {
  id: string;
  category: SavingCategory;
  amount: number;
  unit: string;
  period: SavingPeriod;
  description: string;
  confidence: number;
  isPlaceholder: boolean;
};

export type SavingProjection = {
  estimates: SavingEstimate[];
  totalAnnualSaving: number | null;
  currency: string;
  summary: string;
  isPlaceholder: boolean;
};

export type SavingScenario = {
  id: string;
  name: string;
  description: string;
  projection: SavingProjection;
  assumptions: string[];
};
