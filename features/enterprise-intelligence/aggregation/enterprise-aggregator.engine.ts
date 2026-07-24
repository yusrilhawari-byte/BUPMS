import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import type {
  EnterpriseState,
  EnterpriseTemplate,
} from "@/features/enterprise-intelligence/types/enterprise.types";
import { fleetAverage } from "@/features/enterprise-intelligence/shared/fleet-extractor";

/** Aggregates fleet intelligence into enterprise state. */
export function aggregateEnterprise(
  report: FleetIntelligenceReport,
  templates: EnterpriseTemplate[]
): EnterpriseState {
  return {
    plantCount: report.fleet.plantCount,
    totalEquipment: report.fleet.totalEquipment,
    fleetHealth: report.fleetHealth,
    fleetOptimization: report.fleetOptimization,
    fleetConfidence: report.fleetConfidence,
    averageSafety: fleetAverage(report, (p) => p.safetyScore),
    averageReliability: fleetAverage(report, (p) => p.reliabilityScore),
    averageAvailability: fleetAverage(report, (p) => p.availabilityScore),
    benchmarkCount: report.benchmark.length,
    riskCount: report.risks.length,
    opportunityCount: 0,
    bestPracticeCount: report.bestPractices.length,
    sourceTimestamp: report.timestamp,
  };
}

export const enterpriseAggregator = {
  aggregate: aggregateEnterprise,
};
