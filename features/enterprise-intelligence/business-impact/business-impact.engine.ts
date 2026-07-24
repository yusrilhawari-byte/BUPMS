import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import { BUSINESS_IMPACT_FACTORS } from "@/features/enterprise-intelligence/constants/enterprise-config";
import type {
  BusinessImpact,
  EnterpriseOpportunity,
  EnterpriseRisk,
  EnterpriseTemplate,
} from "@/features/enterprise-intelligence/types/enterprise.types";
import { clamp, fleetAverage, roundTo } from "@/features/enterprise-intelligence/shared/fleet-extractor";

/** Estimates business impact from fleet intelligence analysis. */
export function estimateBusinessImpact(
  report: FleetIntelligenceReport,
  opportunities: EnterpriseOpportunity[],
  risks: EnterpriseRisk[],
  templates: EnterpriseTemplate[]
): BusinessImpact {
  const healthGap = clamp(100 - report.fleetHealth, 0, 50);
  const fuelGap = clamp(85 - fleetAverage(report, (p) => p.fuelEfficiency), 0, 30);
  const opportunityValue = opportunities.reduce((s, o) => s + o.estimatedValue, 0);

  const annualCostSaving = roundTo(
    healthGap * BUSINESS_IMPACT_FACTORS.costSavingPerHealthPoint +
      fuelGap * BUSINESS_IMPACT_FACTORS.costSavingPerHealthPoint * 0.5 +
      opportunityValue * 0.1
  );

  const co2ReductionTons = roundTo(
    fuelGap * BUSINESS_IMPACT_FACTORS.co2PerFuelPoint * report.fleet.plantCount
  );

  const reliabilityGap = clamp(88 - fleetAverage(report, (p) => p.reliabilityScore), 0, 20);
  const reliabilityGainPercent = roundTo(
    reliabilityGap * BUSINESS_IMPACT_FACTORS.reliabilityGainPerPoint
  );

  const availabilityGap = clamp(90 - fleetAverage(report, (p) => p.availabilityScore), 0, 20);
  const availabilityGainPercent = roundTo(
    availabilityGap * BUSINESS_IMPACT_FACTORS.availabilityGainPerPoint
  );

  const riskReductionPercent = roundTo(
    risks.length * BUSINESS_IMPACT_FACTORS.riskReductionPerRisk
  );

  const confidence = clamp(
    Math.round(
      report.fleetConfidence * 0.4 +
        report.fleetOptimization * 0.3 +
        (100 - risks.filter((r) => r.severity === "CRITICAL").length * 10) * 0.3
    ),
    0,
    100
  );

  return {
    annualCostSaving,
    co2ReductionTons,
    reliabilityGainPercent,
    availabilityGainPercent,
    riskReductionPercent,
    currency: "USD",
    confidence,
  };
}

export const businessImpactEngine = {
  estimate: estimateBusinessImpact,
};
