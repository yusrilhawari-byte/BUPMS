import type { DigitalTwinReport } from "@/features/digital-twin/types/twin.types";
import { MAX_FLEET_SUMMARY_LINES } from "@/features/fleet-intelligence/constants/fleet-config";
import { buildFleetSnapshot } from "@/features/fleet-intelligence/builders/fleet.builder";
import type {
  FleetIntelligenceReport,
  FleetIntelligenceSnapshot,
} from "@/features/fleet-intelligence/types/fleet.types";

function buildSummary(snapshot: FleetIntelligenceSnapshot): string[] {
  const summary: string[] = [];

  summary.push(
    `Fleet intelligence generated — ${snapshot.fleet.plantCount} plant(s), fleet health: ${snapshot.fleetHealth}%, optimization: ${snapshot.fleetOptimization}%.`
  );

  if (snapshot.ranking.length > 0) {
    const overall = snapshot.ranking.find((r) => r.category === "OVERALL");
    if (overall?.topPerformer) {
      summary.push(
        `Top performer: ${overall.topPerformer}, bottom: ${overall.bottomPerformer}.`
      );
    }
  }

  if (snapshot.bestPractices.length > 0) {
    summary.push(
      `${snapshot.bestPractices.length} transferable best practice(s) identified.`
    );
  }

  if (snapshot.learning.insights.length > 0) {
    summary.push(
      `Learning: ${snapshot.learning.patternsIdentified} pattern(s), ${snapshot.learning.commonFailures} failure(s), ${snapshot.learning.successfulStrategies} strateg(ies).`
    );
  }

  if (snapshot.risks.length > 0) {
    const criticalRisks = snapshot.risks.filter((r) => r.severity === "CRITICAL" || r.severity === "HIGH");
    summary.push(
      `${snapshot.risks.length} fleet risk(s) identified${criticalRisks.length > 0 ? ` (${criticalRisks.length} high/critical)` : ""}.`
    );
  }

  if (snapshot.recommendationDistribution.length > 0) {
    summary.push(
      `${snapshot.recommendationDistribution.length} recommendation(s) distributed across fleet.`
    );
  }

  const belowTargetKPIs = snapshot.enterpriseKPIs.filter((k) => k.status === "BELOW_TARGET");
  if (belowTargetKPIs.length > 0) {
    summary.push(
      `${belowTargetKPIs.length} KPI(s) below target: ${belowTargetKPIs.map((k) => k.name).join(", ")}.`
    );
  }

  return summary.slice(0, MAX_FLEET_SUMMARY_LINES);
}

/** Builds full FleetIntelligenceReport from digital twin reports. */
export function buildFleetReport(
  reports: DigitalTwinReport[]
): FleetIntelligenceReport {
  const snapshot = buildFleetSnapshot(reports);

  return {
    fleet: snapshot.fleet,
    plants: snapshot.plants,
    benchmark: snapshot.benchmark,
    ranking: snapshot.ranking,
    enterpriseKPIs: snapshot.enterpriseKPIs,
    bestPractices: snapshot.bestPractices,
    learning: snapshot.learning,
    risks: snapshot.risks,
    recommendationDistribution: snapshot.recommendationDistribution,
    fleetHealth: snapshot.fleetHealth,
    fleetOptimization: snapshot.fleetOptimization,
    fleetConfidence: snapshot.fleetConfidence,
    summary: buildSummary(snapshot),
    timestamp: new Date().toISOString(),
    metadata: {
      plantCount: snapshot.fleet.plantCount,
      totalEquipment: snapshot.fleet.totalEquipment,
      benchmarkCount: snapshot.benchmark.length,
      rankingCount: snapshot.ranking.length,
      bestPracticeCount: snapshot.bestPractices.length,
      learningInsightCount: snapshot.learning.insights.length,
      riskCount: snapshot.risks.length,
      recommendationCount: snapshot.recommendationDistribution.length,
      kpiCount: snapshot.enterpriseKPIs.length,
      fleetHealth: snapshot.fleetHealth,
      fleetOptimization: snapshot.fleetOptimization,
      fleetConfidence: snapshot.fleetConfidence,
      sourceReportCount: reports.length,
      sourceReportTimestamps: reports.map((r) => r.timestamp),
    },
  };
}

export const fleetReportBuilder = {
  build: buildFleetReport,
};
