/**
 * Smoke test for Fleet Intelligence Engine.
 * Run: npx --yes tsx scripts/smoke-fleet-intelligence.mjs
 */
import { runCombustionIntelligence } from "../features/engineering-disciplines/combustion/index.ts";
import { runFeedwaterIntelligence } from "../features/engineering-disciplines/feedwater/index.ts";
import { runSteamIntelligence } from "../features/engineering-disciplines/steam/index.ts";
import { runWaterTreatmentIntelligence } from "../features/engineering-disciplines/water-treatment/index.ts";
import { runBoilerHealthIndex } from "../features/engineering-health/boiler-health/index.ts";
import { runBoilerHealthTimeline } from "../features/engineering-health/history/index.ts";
import { runCrossDisciplineCorrelation } from "../shared/cross-discipline-correlation/index.ts";
import { runRootCauseReasoning } from "../shared/root-cause-reasoning/index.ts";
import { runOperationalPriority } from "../shared/operational-priority/index.ts";
import { runEngineeringOpportunity } from "../shared/engineering-opportunity/index.ts";
import { runExecutiveDecisionCard } from "../shared/executive-decision-card/index.ts";
import { runSituationAwareness } from "../shared/situation-awareness/index.ts";
import { runRiskRadar } from "../shared/risk-radar/index.ts";
import { runActionCenter } from "../shared/action-center/index.ts";
import {
  runFleetIntelligence,
  getFleetHealth,
  getFleetRanking,
  getFleetRisk,
  getFleetOpportunities,
  getFleetCapacity,
  getBestBoiler,
  getWorstBoiler,
  mapToMissionControl,
  mapToBoilerWorkspace,
  mapToExecutive,
} from "../shared/fleet-intelligence/index.ts";

async function buildBoilerStack(equipmentId, boilerName, productionSnapshot) {
  const combustion = runCombustionIntelligence({ equipmentId });
  const feedwater = runFeedwaterIntelligence({ equipmentId });
  const steam = runSteamIntelligence({ equipmentId });
  const waterTreatment = runWaterTreatmentIntelligence({ equipmentId });
  const boilerHealth = runBoilerHealthIndex({ equipmentId });
  const timeline = runBoilerHealthTimeline(boilerHealth, { range: "7-days" });
  const correlation = runCrossDisciplineCorrelation({
    combustion, feedwater, steam, waterTreatment, boilerHealth,
  });
  const reasoning = runRootCauseReasoning({
    combustion, feedwater, steam, waterTreatment,
    crossDisciplineCorrelation: correlation, timeline,
  });
  const priority = runOperationalPriority({
    boilerHealth,
    recommendations: reasoning.recommendedActions,
    rootCauseReasoning: reasoning,
    crossDisciplineCorrelation: correlation,
    timeline, forecast: timeline.forecast,
    signals: boilerHealth.signals,
  });
  const opportunity = runEngineeringOpportunity({
    boilerHealth, operationalPriority: priority,
    recommendations: reasoning.recommendedActions,
    rootCauseReasoning: reasoning,
    crossDisciplineCorrelation: correlation,
    timeline, forecast: timeline.forecast,
    signals: boilerHealth.signals,
  });
  const executiveCard = runExecutiveDecisionCard({
    boilerHealth, operationalPriority: priority,
    engineeringOpportunity: opportunity,
    rootCauseReasoning: reasoning,
    crossDisciplineCorrelation: correlation,
    timeline, forecast: timeline.forecast,
    recommendations: reasoning.recommendedActions,
    signals: boilerHealth.signals,
  });
  const situation = runSituationAwareness({
    executiveDecisionCard: executiveCard,
    operationalPriority: priority,
    engineeringOpportunity: opportunity,
    boilerHealth, timeline,
    forecast: timeline.forecast,
    signals: boilerHealth.signals,
    crossDisciplineCorrelation: correlation,
  });
  const radar = runRiskRadar({
    boilerHealth, timeline,
    forecast: timeline.forecast,
    situationAwareness: situation,
    operationalPriority: priority,
    engineeringOpportunity: opportunity,
    crossDisciplineCorrelation: correlation,
    rootCauseReasoning: reasoning,
    executiveDecisionCard: executiveCard,
    signals: boilerHealth.signals,
  });
  const actionCenter = runActionCenter({
    operationalPriority: priority,
    engineeringOpportunity: opportunity,
    riskRadar: radar,
    situationAwareness: situation,
    executiveDecisionCard: executiveCard,
    recommendationBundle: { equipmentId, recommendations: reasoning.recommendedActions },
    signals: boilerHealth.signals,
    timeline, forecast: timeline.forecast,
  });

  return {
    equipmentId,
    boilerName,
    boilerHealth,
    timeline,
    forecast: timeline.forecast,
    operationalPriority: priority,
    engineeringOpportunity: opportunity,
    executiveDecisionCard: executiveCard,
    situationAwareness: situation,
    riskRadar: radar,
    actionCenter,
    productionSnapshot,
  };
}

const boilerB = await buildBoilerStack("BLR-B-002", "Boiler B", {
  currentSteamProduction: 42.8,
  productionCapacity: 45,
  steamDemand: 45.2,
  operationalStatus: "operating",
  unit: "t/h",
});

const fleet = runFleetIntelligence({
  plantId: "plant-boiler-house-001",
  plantName: "Boiler House — Utility Plant",
  boilers: [boilerB],
  fleetSteamDemand: 45.2,
});

console.log("=== FLEET INTELLIGENCE SMOKE TEST ===");
console.log("Fleet Status:", fleet.fleetHealth.status);
console.log("Fleet Health:", fleet.fleetHealth.averageScore);
console.log("Boilers:", fleet.fleetHealth.boilerCount);
console.log("Operating:", fleet.operatingBoilers);
console.log("Capacity:", fleet.currentSteamProduction + "/" + fleet.fleetCapacity.fleetCapacity, fleet.fleetCapacity.unit);
console.log("Available:", fleet.availableCapacity, fleet.fleetCapacity.unit);
console.log("Demand coverage:", fleet.steamDemandCoverage + "%");
console.log("Fleet Risk:", fleet.fleetRisk.level, "—", fleet.fleetRisk.highestRiskBoiler);
console.log("Fleet Opportunity:", fleet.fleetOpportunity.level, fleet.fleetOpportunity.totalOpportunities);
console.log("Top Priority:", fleet.fleetPriority.topPriority, "on", fleet.fleetPriority.topBoiler);
console.log("Best:", fleet.bestPerformingBoiler?.boilerName);
console.log("Worst:", fleet.lowestHealthBoiler?.boilerName);
console.log("Highest Risk:", fleet.highestRiskBoiler?.boilerName);
console.log("Action queue:", fleet.fleetActionQueue.length);
console.log("Signals:", fleet.fleetSignals.length);
console.log("Confidence:", fleet.confidence + "%");
console.log("Headline:", fleet.executiveHeadline);
console.log("Summary:", fleet.fleetSummary.slice(0, 140) + "...");

const mc = mapToMissionControl(fleet);
console.log("Mission Control health:", mc.fleetHealthCard.averageScore, mc.fleetHealthCard.status);
console.log("Ranking:", mc.fleetRanking.length);

const ws = mapToBoilerWorkspace(fleet);
console.log("Workspace ranking:", ws.boilerRanking.length);
console.log("Fleet actions:", ws.fleetActionQueue.length);

const exec = mapToExecutive(fleet);
console.log("Executive status:", exec.overallPlantStatus);
console.log("Production ready:", exec.productionReadiness.ready);

fleet.fleetRanking.forEach((r) => {
  console.log(`  #${r.rank} ${r.boilerName} — composite=${r.compositeScore} health=${r.healthScore}`);
});

console.log("Query health:", getFleetHealth(fleet).averageScore);
console.log("Query ranking:", getFleetRanking(fleet).length);
console.log("Query risk:", getFleetRisk(fleet).level);
console.log("Query opportunities:", getFleetOpportunities(fleet).totalOpportunities);
console.log("Query capacity:", getFleetCapacity(fleet).fleetCapacity);
console.log("Query best:", getBestBoiler(fleet)?.boilerName);
console.log("Query worst:", getWorstBoiler(fleet)?.boilerName);
