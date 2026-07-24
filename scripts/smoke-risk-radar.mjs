/**
 * Smoke test for Risk Radar Engine.
 * Run: npx --yes tsx scripts/smoke-risk-radar.mjs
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
import {
  runRiskRadar,
  getHighestRisk,
  getEmergingRisks,
  getMonitoringItems,
  getRiskTimeline,
  mapToMissionControl,
  mapToBoilerWorkspace,
} from "../shared/risk-radar/index.ts";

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
  timeline,
  forecast: timeline.forecast,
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
  boilerHealth,
  timeline,
  forecast: timeline.forecast,
  situationAwareness: situation,
  operationalPriority: priority,
  engineeringOpportunity: opportunity,
  crossDisciplineCorrelation: correlation,
  rootCauseReasoning: reasoning,
  executiveDecisionCard: executiveCard,
  signals: boilerHealth.signals,
});

console.log("=== RISK RADAR SMOKE TEST ===");
console.log("Risk Level:", radar.riskLevel);
console.log("Overall Risk:", radar.overallRisk.slice(0, 90) + "...");
console.log("Severity:", radar.severity, "| Probability:", radar.probability);
console.log("Window:", radar.estimatedWindow);
console.log("Highest Risk:", radar.highestRisk?.title);
console.log("Highest Score:", radar.highestRisk?.emergingScore);
console.log("Owner:", radar.recommendedOwner);
console.log("Action:", radar.recommendedAction?.slice(0, 70) + "...");
console.log("Emerging risks:", radar.emergingRisks.length);
console.log("Top five:", radar.topFiveRisks.length);
console.log("Monitoring:", radar.monitoringItems.length);
console.log("Timeline entries:", radar.riskTimeline.length);
console.log("Confidence:", radar.confidence + "%");
console.log("Narrative:", radar.executiveNarrative.slice(0, 120) + "...");

const mc = mapToMissionControl(radar);
console.log("Mission Control panel:", mc.riskRadarPanel.riskLevel, mc.riskRadarPanel.emergingCount);
console.log("Highest:", mc.highestRisk?.title);

const ws = mapToBoilerWorkspace(radar);
console.log("Workspace checklist:", ws.operatorChecklist.length);

radar.topFiveRisks.forEach((r) => {
  console.log(`  [${r.severity}/${r.probability}] ${r.title} — ${r.estimatedWindow} score=${r.emergingScore}`);
});

console.log("Query highest:", getHighestRisk(radar)?.title);
console.log("Query emerging:", getEmergingRisks(radar).length);
console.log("Query monitoring:", getMonitoringItems(radar).length);
console.log("Query timeline:", getRiskTimeline(radar).length);
