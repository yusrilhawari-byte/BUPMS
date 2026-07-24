/**
 * Business impact foundation contracts.
 * Reusable across ROI, correlation, and sustainability modules.
 * No calculations — contracts only.
 */

export type ImpactSeverityLabel = "Low" | "Moderate" | "High" | "Critical";

export type ImpactResourceType =
  | "gas"
  | "steam"
  | "water"
  | "electricity"
  | "chemical"
  | "fuel"
  | "other";

export type ResourceImpactEstimate = {
  resource: ImpactResourceType;
  additionalAmount: number;
  unit: string;
  period: "hourly" | "daily" | "monthly" | "annual";
  description: string;
  isPlaceholder: boolean;
};

export type BusinessImpactEstimate = {
  severityLabel: ImpactSeverityLabel;
  resourceImpacts: ResourceImpactEstimate[];
  dailyCostEstimate: number | null;
  monthlyCostEstimate: number | null;
  annualProjection: number | null;
  currency: string;
  summary: string;
  isPlaceholder: boolean;
};

export type ImpactComparison = {
  baselineLabel: string;
  actualLabel: string;
  deviationPercent: number;
  impactEstimate: BusinessImpactEstimate;
};
