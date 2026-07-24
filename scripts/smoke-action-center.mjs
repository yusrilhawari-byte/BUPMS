/**
 * Smoke test for Action Center Engine.
 * Run: npx --yes tsx scripts/smoke-action-center.mjs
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
import {
  runActionCenter,
  getTopActions,
  getTodayActions,
  getMonitoringActions,
  getOwnerQueue,
  getActionTimeline,
  mapToMissionControl,
  mapToBoilerWorkspace,
  mapToCmms,
} from "../shared/action-center/index.ts";

const equipmentId = "BLR-B-002";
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
  recommendationBundle: {
    equipmentId,
    recommendations: reasoning.recommendedActions,
  },
  signals: boilerHealth.signals,
  timeline,
  forecast: timeline.forecast,
});

console.log("=== ACTION CENTER SMOKE TEST ===");
console.log("Status:", actionCenter.overallStatus);
console.log("Queue size:", actionCenter.actionQueue.length);
console.log("Top actions:", actionCenter.topActions.length);
console.log("Today:", actionCenter.todayActions.length);
console.log("Next shift:", actionCenter.nextShiftActions.length);
console.log("Scheduled:", actionCenter.scheduledActions.length);
console.log("Monitoring:", actionCenter.monitoringActions.length);
console.log("Optimization:", actionCenter.optimizationActions.length);
console.log("Confidence:", actionCenter.confidence + "%");
console.log("Headline:", actionCenter.executiveHeadline);
console.log("Summary:", actionCenter.executiveSummary.slice(0, 120) + "...");
console.log("Risk reduction:", actionCenter.estimatedRiskReduction?.slice(0, 80));
console.log("Opportunity gain:", actionCenter.estimatedOpportunityGain?.slice(0, 80));
console.log("Merge trace:", actionCenter.aiMetadata.mergeTrace.length, "merges");
console.log("Owners:", actionCenter.ownerAssignments.length);
console.log("Windows:", actionCenter.executionWindows.length);
console.log("CMMS ready:", actionCenter.plannerMetadata.cmmsReady);

const mc = mapToMissionControl(actionCenter);
console.log("Mission Control top:", mc.topActions[0]?.title, mc.topActions[0]?.owner);

const ws = mapToBoilerWorkspace(actionCenter);
console.log("Operator checklist:", ws.operatorChecklist.length);
console.log("Engineering queue:", ws.engineeringQueue.length);

const cmms = mapToCmms(actionCenter);
console.log("CMMS work orders:", cmms.length);

actionCenter.topActions.slice(0, 6).forEach((a) => {
  console.log(`  [${a.actionType}] ${a.title} — ${a.owner} (${a.executionWindow}) score=${a.rankScore}`);
});

console.log("Query top:", getTopActions(actionCenter).length);
console.log("Query today:", getTodayActions(actionCenter).length);
console.log("Query monitoring:", getMonitoringActions(actionCenter).length);
console.log("Query owners:", Object.keys(getOwnerQueue(actionCenter)).length);
console.log("Query timeline:", getActionTimeline(actionCenter).length);
