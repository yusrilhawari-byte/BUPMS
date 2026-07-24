/**
 * Fleet Intelligence Engine orchestrator.
 * Single source of truth for boiler fleet intelligence.
 */

import { aggregateFleetEfficiency } from "./aggregation";
import { aggregateFleetAvailability } from "./availability";
import {
  aggregateFleetCapacity,
  getCapacityUtilization,
} from "./capacity";
import { normalizeFleetInput } from "./collector";
import {
  aggregateFleetHealth,
  findHighestEfficiencyBoiler,
  findHighestFuelConsumer,
  findLowestHealthBoiler,
} from "./health";
import { FLEET_INTELLIGENCE_MODULE_METADATA } from "./metadata";
import { aggregateFleetOpportunity, findHighestOpportunityBoiler } from "./opportunity";
import {
  findBestPerformingBoiler,
  generateFleetRanking,
} from "./ranking";
import { aggregateFleetRisk, findHighestRiskBoiler } from "./risk";
import {
  FLEET_HEADLINE_TEMPLATES,
  resolveFleetStatus,
} from "./registry";
import type {
  FleetAiMetadata,
  FleetBoilerHighlight,
  FleetDigitalTwinMetadata,
  FleetHistorianMetadata,
  FleetInput,
  FleetIntelligenceResult,
  FleetPlannerMetadata,
  FleetPrioritySummary,
  FleetStatus,
} from "./types";
import type { NormalizedBoilerSnapshot } from "./collector";

function toHighlight(
  boiler: NormalizedBoilerSnapshot | null,
  label: string
): FleetBoilerHighlight | null {
  if (!boiler) return null;
  return {
    equipmentId: boiler.entry.equipmentId,
    boilerName: boiler.entry.boilerName,
    label,
  };
}

function aggregateFleetPriority(
  boilers: NormalizedBoilerSnapshot[]
): FleetPrioritySummary {
  if (boilers.length === 0) {
    return { topPriority: null, topBoiler: null, summary: "No fleet data." };
  }

  const sorted = [...boilers].sort((a, b) => {
    const order = ["P1", "P2", "P3", "P4", "P5", "P6"];
    const aP = a.entry.operationalPriority.topPriority?.priority ?? "P6";
    const bP = b.entry.operationalPriority.topPriority?.priority ?? "P6";
    return order.indexOf(aP) - order.indexOf(bP);
  });

  const top = sorted[0];
  const topPriority = top.entry.operationalPriority.topPriority?.title ?? null;

  return {
    topPriority,
    topBoiler: top.entry.boilerName,
    summary: topPriority
      ? `Fleet top priority: ${topPriority} on ${top.entry.boilerName}.`
      : "Fleet operating with routine priorities.",
  };
}

function collectFleetActions(
  boilers: NormalizedBoilerSnapshot[]
): import("../action-center").ActionCenterItem[] {
  return boilers
    .flatMap((b) => b.entry.actionCenter.actionQueue)
    .sort((a, b) => b.rankScore - a.rankScore)
    .slice(0, 30);
}

function collectFleetSignals(boilers: NormalizedBoilerSnapshot[]): string[] {
  return [
    ...new Set(
      boilers.flatMap((b) => [
        ...b.entry.situationAwareness.keySignals,
        ...b.entry.riskRadar.supportingSignals,
        ...b.entry.actionCenter.supportingSignals,
      ])
    ),
  ].slice(0, 20);
}

function collectFleetRecommendations(
  boilers: NormalizedBoilerSnapshot[]
): string[] {
  return boilers
    .map(
      (b) =>
        b.entry.executiveDecisionCard.topPriority ??
        b.entry.operationalPriority.topPriority?.title
    )
    .filter((r): r is string => r !== null && r !== undefined)
    .slice(0, 10);
}

function buildFleetSummary(
  plantName: string,
  fleetStatus: FleetStatus,
  health: import("./types").FleetHealthSummary,
  availability: import("./types").FleetAvailabilitySummary,
  capacity: import("./types").FleetCapacitySummary,
  risk: import("./types").FleetRiskSummary,
  opportunity: import("./types").FleetOpportunitySummary
): string {
  return (
    `${plantName} fleet status: ${fleetStatus}. ` +
    `${health.boilerCount} boiler(s), average health ${health.averageScore}/100. ` +
    `${availability.operatingBoilers} operating, ${availability.standbyBoilers} standby. ` +
    `Capacity: ${capacity.currentSteamProduction}/${capacity.fleetCapacity} ${capacity.unit}. ` +
    `Risk: ${risk.level}. Opportunities: ${opportunity.totalOpportunities}.`
  );
}

function buildExecutiveSummary(
  context: ReturnType<typeof normalizeFleetInput>,
  fleetStatus: FleetStatus,
  priority: FleetPrioritySummary,
  risk: import("./types").FleetRiskSummary,
  opportunity: import("./types").FleetOpportunitySummary,
  capacity: import("./types").FleetCapacitySummary
): string {
  return (
    `${context.plantName} plant intelligence: ${fleetStatus}. ` +
    `${priority.summary} ` +
    `Fleet risk ${risk.level}${risk.highestRiskBoiler ? ` — watch ${risk.highestRiskBoiler}` : ""}. ` +
    `${opportunity.totalOpportunities} fleet optimization opportunities. ` +
    `Steam production ${capacity.currentSteamProduction} ${capacity.unit}` +
    (capacity.steamDemandCoverage
      ? ` (${capacity.steamDemandCoverage}% demand coverage).`
      : ".")
  ).slice(0, 600);
}

function averageConfidence(boilers: NormalizedBoilerSnapshot[]): number {
  if (boilers.length === 0) return 0;
  return Math.round(
    boilers.reduce((s, b) => s + b.entry.executiveDecisionCard.overallConfidence, 0) /
      boilers.length
  );
}

export function runFleetIntelligence(
  input: FleetInput
): FleetIntelligenceResult {
  const context = normalizeFleetInput(input);
  const { boilers, plantName, plantId, timestamp, fleetSteamDemand } = context;

  const fleetCapacity = aggregateFleetCapacity(boilers, fleetSteamDemand);
  const utilization = getCapacityUtilization(fleetCapacity);

  let fleetHealth = aggregateFleetHealth(boilers);
  const availability = aggregateFleetAvailability(boilers);
  const fleetEfficiency = aggregateFleetEfficiency(boilers);
  const fleetRisk = aggregateFleetRisk(boilers);
  const fleetOpportunity = aggregateFleetOpportunity(boilers);
  const fleetPriority = aggregateFleetPriority(boilers);

  const criticalCount = fleetHealth.criticalCount;
  const highRiskCount = boilers.filter(
    (b) =>
      b.entry.riskRadar.riskLevel === "Very High" ||
      b.entry.riskRadar.riskLevel === "High"
  ).length;
  const attentionCount = fleetHealth.attentionCount;

  const { status: fleetStatus, ruleId } = resolveFleetStatus(
    criticalCount,
    highRiskCount,
    attentionCount,
    utilization
  );

  fleetHealth = { ...fleetHealth, status: fleetStatus };

  const fleetRanking = generateFleetRanking(boilers, fleetStatus);
  const best = findBestPerformingBoiler(fleetRanking);

  const highestRisk = findHighestRiskBoiler(boilers);
  const lowestHealth = findLowestHealthBoiler(boilers);
  const highestEfficiency = findHighestEfficiencyBoiler(boilers);
  const highestFuel = findHighestFuelConsumer(boilers);
  const highestOpportunity = findHighestOpportunityBoiler(boilers);

  const fleetActionQueue = collectFleetActions(boilers);
  const fleetSignals = collectFleetSignals(boilers);
  const fleetRecommendations = collectFleetRecommendations(boilers);

  const executiveHeadline =
    FLEET_HEADLINE_TEMPLATES[fleetStatus] ??
    `${plantName} fleet status: ${fleetStatus}.`;

  const fleetSummary = buildFleetSummary(
    plantName,
    fleetStatus,
    fleetHealth,
    availability,
    fleetCapacity,
    fleetRisk,
    fleetOpportunity
  );

  const executiveSummary = buildExecutiveSummary(
    context,
    fleetStatus,
    fleetPriority,
    fleetRisk,
    fleetOpportunity,
    fleetCapacity
  );

  const confidence = averageConfidence(boilers);

  const aiMetadata: FleetAiMetadata = {
    assumptions: [
      "Fleet Intelligence aggregates deterministic boiler outputs only.",
      "No engineering calculations or duplicated business logic.",
      "Ranking weights and fleet status rules defined in registry.ts.",
      "Capacity values consumed from production snapshots and plant registry.",
    ],
    aggregationTrace: [
      `Boilers: ${boilers.length}`,
      `Fleet health avg: ${fleetHealth.averageScore}`,
      `Capacity utilization: ${utilization}%`,
      `Fleet status rule: ${ruleId} → ${fleetStatus}`,
      `Actions collected: ${fleetActionQueue.length}`,
      `Signals collected: ${fleetSignals.length}`,
    ],
    rankingTrace: fleetRanking
      .slice(0, 5)
      .map((r) => `${r.boilerName}: composite=${r.compositeScore}`),
    sourceModules: [
      "boiler-health",
      "operational-priority",
      "engineering-opportunity",
      "executive-decision-card",
      "situation-awareness",
      "risk-radar",
      "action-center",
    ],
  };

  const historianMetadata: FleetHistorianMetadata = {
    timestamp,
    plantId,
    boilerCount: boilers.length,
    fleetStatus,
    fleetHealthScore: fleetHealth.averageScore,
  };

  const plannerMetadata: FleetPlannerMetadata = {
    plannerReady: boilers.some(
      (b) => b.entry.actionCenter.plannerMetadata.plannerReady
    ),
    productionReadiness:
      availability.operatingBoilers > 0 &&
      fleetStatus !== "Critical" &&
      fleetStatus !== "High Risk",
    capacityLimited: fleetStatus === "Capacity Limited" || utilization >= 90,
    actionCount: fleetActionQueue.length,
  };

  const digitalTwinMetadata: FleetDigitalTwinMetadata = {
    plantContext: plantName,
    operatingBoilerIds: boilers
      .filter((b) => b.production.operationalStatus === "operating")
      .map((b) => b.entry.equipmentId),
    totalCapacity: fleetCapacity.fleetCapacity,
    unit: fleetCapacity.unit,
  };

  return {
    plantId,
    plantName,
    fleetHealth,
    fleetAvailability: availability,
    fleetEfficiency,
    fleetCapacity,
    availableCapacity: fleetCapacity.availableCapacity,
    productionCapacity: fleetCapacity.productionCapacity,
    currentSteamProduction: fleetCapacity.currentSteamProduction,
    steamDemandCoverage: fleetCapacity.steamDemandCoverage,
    operatingBoilers: availability.operatingBoilers,
    standbyBoilers: availability.standbyBoilers,
    maintenanceBoilers: availability.maintenanceBoilers,
    highestRiskBoiler: toHighlight(highestRisk, "Highest Risk"),
    bestPerformingBoiler: best
      ? {
          equipmentId: best.equipmentId,
          boilerName: best.boilerName,
          label: "Best Performing",
        }
      : null,
    lowestHealthBoiler: toHighlight(lowestHealth, "Lowest Health"),
    highestEfficiencyBoiler: toHighlight(highestEfficiency, "Highest Efficiency"),
    highestFuelConsumer: toHighlight(highestFuel, "Highest Fuel Consumer"),
    highestOpportunityBoiler: toHighlight(
      highestOpportunity,
      "Highest Opportunity"
    ),
    fleetRisk,
    fleetOpportunity,
    fleetPriority,
    fleetRecommendations,
    fleetActionQueue,
    fleetSignals,
    fleetRanking,
    fleetSummary,
    executiveHeadline,
    executiveSummary,
    confidence,
    generatedAt: timestamp,
    historianMetadata,
    plannerMetadata,
    digitalTwinMetadata,
    aiMetadata,
  };
}

export { FLEET_INTELLIGENCE_MODULE_METADATA };
