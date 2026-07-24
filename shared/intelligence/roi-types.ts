/**
 * ROI foundation interfaces.
 * Contracts only — no ROI calculation engine.
 */

export type EstimatedSaving = {
  resource: "gas" | "steam" | "water" | "electricity" | "chemical" | "other";
  amount: number;
  unit: string;
  period: "hourly" | "daily" | "monthly" | "annual";
  description: string;
  isPlaceholder: boolean;
};

export type EstimatedInvestment = {
  category: "labour" | "parts" | "contractor" | "downtime" | "other";
  amount: number;
  currency: string;
  description: string;
  isPlaceholder: boolean;
};

export type PaybackPeriod = {
  value: number;
  unit: "days" | "months" | "years";
  description: string;
};

export type AnnualSaving = {
  amount: number;
  currency: string;
  breakdown: EstimatedSaving[];
  isPlaceholder: boolean;
};

export type ROIResult = {
  estimatedSavings: EstimatedSaving[];
  estimatedInvestment: EstimatedInvestment[];
  annualSaving: AnnualSaving;
  paybackPeriod: PaybackPeriod;
  roiPercent: number | null;
  summary: string;
  isPlaceholder: boolean;
};

export type ROIProvider = {
  id: string;
  title: string;
  supportedCapabilityIds: string[];
  /** Future: returns ROI analysis */
  provide?: (capabilityIds: string[]) => ROIResult | null;
};
