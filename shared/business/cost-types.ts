/**
 * Cost projection foundation contracts.
 * Future ROI and business impact engines consume these types.
 */

export type CostCategory =
  | "fuel"
  | "energy"
  | "water"
  | "chemical"
  | "labour"
  | "maintenance"
  | "downtime"
  | "other";

export type CostPeriod = "hourly" | "daily" | "monthly" | "annual";

export type CostEstimate = {
  id: string;
  category: CostCategory;
  amount: number;
  currency: string;
  period: CostPeriod;
  description: string;
  isPlaceholder: boolean;
};

export type CostProjection = {
  additionalCosts: CostEstimate[];
  avoidedCosts: CostEstimate[];
  netDailyCost: number | null;
  netMonthlyCost: number | null;
  netAnnualCost: number | null;
  currency: string;
  summary: string;
  isPlaceholder: boolean;
};

export type CostScenarioComparison = {
  baselineScenarioId: string;
  improvedScenarioId: string;
  netSaving: number;
  currency: string;
  period: CostPeriod;
  description: string;
};
