import type {
  BenefitEstimate,
  RecommendationTemplate,
} from "@/features/engineering-recommendation/types/recommendation.types";
import type { EngineeringFinding } from "@/features/engineering-finding/types/finding.types";
import {
  BASE_ANNUAL_ENERGY_COST,
  CO2_FACTOR_KG_PER_KWH,
} from "@/features/engineering-recommendation/constants/recommendation-config";

/** Estimates benefits scaled by finding severity and confidence. */
export function estimateBenefits(
  template: RecommendationTemplate,
  finding: EngineeringFinding
): BenefitEstimate {
  const severityMultiplier = getSeverityMultiplier(finding.severity);
  const confidenceFactor = finding.confidence / 100;
  const scale = severityMultiplier * confidenceFactor;

  const base = template.benefitTemplate;

  return {
    fuelSavingPercent: base.fuelSavingPercent
      ? Math.round(base.fuelSavingPercent * scale * 100) / 100
      : undefined,
    steamImprovementPercent: base.steamImprovementPercent
      ? Math.round(base.steamImprovementPercent * scale * 100) / 100
      : undefined,
    energySavingKwh: base.energySavingKwh
      ? Math.round(base.energySavingKwh * scale)
      : undefined,
    costSaving: base.costSaving
      ? Math.round(base.costSaving * scale)
      : estimateCostSaving(template.estimatedSavingPercent, scale),
    co2Reduction: base.co2Reduction
      ? Math.round(base.co2Reduction * scale)
      : base.energySavingKwh
        ? Math.round(base.energySavingKwh * scale * CO2_FACTOR_KG_PER_KWH)
        : undefined,
    reliabilityImprovement: base.reliabilityImprovement,
  };
}

/** Estimates annual cost saving from saving percentage. */
export function estimateCostSaving(savingPercent: number, scale = 1): number {
  return Math.round(BASE_ANNUAL_ENERGY_COST * (savingPercent / 100) * scale);
}

/** Estimates total annual saving from benefit estimates. */
export function estimateTotalAnnualSaving(benefits: BenefitEstimate[]): number {
  return benefits.reduce((sum, b) => sum + (b.costSaving ?? 0), 0);
}

function getSeverityMultiplier(severity: EngineeringFinding["severity"]): number {
  switch (severity) {
    case "critical":
      return 1.2;
    case "high":
      return 1.0;
    case "medium":
      return 0.8;
    case "low":
      return 0.6;
    default:
      return 0.5;
  }
}

export const benefitEstimator = {
  name: "benefit-estimator",
  estimate: estimateBenefits,
  estimateTotal: estimateTotalAnnualSaving,
};
