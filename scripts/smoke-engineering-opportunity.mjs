/**
 * Smoke test for Engineering Opportunity Engine.
 * Run: npx --yes tsx scripts/smoke-engineering-opportunity.mjs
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
import {
  runEngineeringOpportunity,
  getTopOpportunity,
  getOpportunityQueue,
  getFuelOpportunities,
  mapToMissionControl,
  mapToBoilerWorkspace,
} from "../shared/engineering-opportunity/index.ts";

const equipmentId = "BLR-B-002";
const combustion = runCombustionIntelligence({ equipmentId });
const feedwater = runFeedwaterIntelligence({ equipmentId });
const steam = runSteamIntelligence({ equipmentId });
const waterTreatment = runWaterTreatmentIntelligence({ equipmentId });
const boilerHealth = runBoilerHealthIndex({ equipmentId });
const timeline = runBoilerHealthTimeline(boilerHealth, { range: "7-days" });
const correlation = runCrossDisciplineCorrelation({
  combustion,
  feedwater,
  steam,
  waterTreatment,
  boilerHealth,
});
const reasoning = runRootCauseReasoning({
  combustion,
  feedwater,
  steam,
  waterTreatment,
  crossDisciplineCorrelation: correlation,
  timeline,
});
const priority = runOperationalPriority({
  boilerHealth,
  recommendations: reasoning.recommendedActions,
  rootCauseReasoning: reasoning,
  crossDisciplineCorrelation: correlation,
  timeline,
  forecast: timeline.forecast,
  signals: boilerHealth.signals,
});

const opportunity = runEngineeringOpportunity({
  boilerHealth,
  operationalPriority: priority,
  recommendations: reasoning.recommendedActions,
  rootCauseReasoning: reasoning,
  crossDisciplineCorrelation: correlation,
  timeline,
  forecast: timeline.forecast,
  signals: boilerHealth.signals,
});

console.log("=== ENGINEERING OPPORTUNITY SMOKE TEST ===");
console.log("Status:", opportunity.overallOpportunityStatus);
console.log("Queue size:", opportunity.opportunityQueue.length);
console.log("Top opportunity:", opportunity.topOpportunity?.title);
console.log("Top owner:", opportunity.topOpportunity?.owner);
console.log("Top window:", opportunity.topOpportunity?.executionWindow);
console.log("Top score:", opportunity.topOpportunity?.opportunityScore);
console.log("Fuel opportunities:", opportunity.fuelSavingOpportunities.length);
console.log("Water opportunities:", opportunity.waterSavingOpportunities.length);
console.log("Steam opportunities:", opportunity.steamSavingOpportunities.length);
console.log("Maintenance:", opportunity.maintenanceOpportunities.length);
console.log("Confidence:", opportunity.confidence + "%");
console.log("Business value:", opportunity.estimatedBusinessValue.summary.slice(0, 100) + "...");
console.log("Executive:", opportunity.executiveSummary.narrative.slice(0, 140) + "...");
console.log("Merge trace:", opportunity.aiMetadata.mergeTrace.length, "merges");
console.log("Owner assignments:", opportunity.ownerAssignments.length);

const mc = mapToMissionControl(opportunity);
console.log("Mission Control:", mc.topOpportunity, mc.owner, mc.executionWindow);

const ws = mapToBoilerWorkspace(opportunity);
console.log("Boiler Workspace cards:", ws.opportunityCards.length);

opportunity.opportunityQueue.slice(0, 6).forEach((i) => {
  console.log(
    `  [${i.category}] ${i.title} — ${i.owner} (${i.executionWindow}) score=${i.opportunityScore}`
  );
});

console.log("Query API top:", getTopOpportunity(opportunity)?.title);
console.log("Query API queue:", getOpportunityQueue(opportunity).length);
console.log("Query API fuel:", getFuelOpportunities(opportunity).length);
