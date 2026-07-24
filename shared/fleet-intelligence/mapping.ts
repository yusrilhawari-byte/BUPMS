/**
 * Downstream consumer mapping.
 */

import type { FleetIntelligenceResult } from "./types";

export function mapToMissionControl(result: FleetIntelligenceResult) {
  return {
    fleetHealthCard: {
      averageScore: result.fleetHealth.averageScore,
      status: result.fleetHealth.status,
      boilerCount: result.fleetHealth.boilerCount,
      confidence: result.confidence,
    },
    fleetRanking: result.fleetRanking.map((r) => ({
      rank: r.rank,
      boilerName: r.boilerName,
      score: r.compositeScore,
      health: r.healthScore,
    })),
    fleetRisk: {
      level: result.fleetRisk.level,
      highestBoiler: result.fleetRisk.highestRiskBoiler,
      criticalCount: result.fleetRisk.criticalBoilerCount,
    },
    fleetCapacity: {
      capacity: result.fleetCapacity.fleetCapacity,
      production: result.currentSteamProduction,
      available: result.availableCapacity,
      coverage: result.steamDemandCoverage,
      unit: result.fleetCapacity.unit,
    },
    productionOverview: {
      operating: result.operatingBoilers,
      standby: result.standbyBoilers,
      maintenance: result.maintenanceBoilers,
      demandCoverage: result.steamDemandCoverage,
    },
  };
}

export function mapToBoilerWorkspace(result: FleetIntelligenceResult) {
  return {
    fleetOverview: {
      status: result.fleetHealth.status,
      headline: result.executiveHeadline,
      summary: result.fleetSummary,
      health: result.fleetHealth.averageScore,
      availability: result.fleetAvailability.fleetAvailability,
    },
    boilerComparison: result.fleetRanking.map((r) => ({
      equipmentId: r.equipmentId,
      boilerName: r.boilerName,
      health: r.healthScore,
      efficiency: r.efficiencyScore,
      risk: r.riskScore,
      rank: r.rank,
    })),
    boilerRanking: result.fleetRanking,
    fleetActionQueue: result.fleetActionQueue.slice(0, 15).map((a) => ({
      id: a.id,
      title: a.title,
      owner: a.owner,
      window: a.executionWindow,
      type: a.actionType,
    })),
  };
}

export function mapToExecutive(result: FleetIntelligenceResult) {
  return {
    overallPlantStatus: result.fleetHealth.status,
    executiveSummary: result.executiveSummary,
    highestFleetRisk: result.highestRiskBoiler,
    highestFleetOpportunity: result.highestOpportunityBoiler,
    productionReadiness: {
      ready: result.plannerMetadata.productionReadiness,
      capacityLimited: result.plannerMetadata.capacityLimited,
      steamCoverage: result.steamDemandCoverage,
      operatingBoilers: result.operatingBoilers,
    },
    headline: result.executiveHeadline,
  };
}
