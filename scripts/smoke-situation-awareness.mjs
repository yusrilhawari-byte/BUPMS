/**
 * Smoke test for Situation Awareness Engine.
 * Run: npx --yes tsx scripts/smoke-situation-awareness.mjs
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
import {
  runSituationAwareness,
  getSituation,
  getAttentionAreas,
  getCurrentRisk,
  getShiftFocus,
  mapToMissionControl,
  mapToBoilerWorkspace,
} from "../shared/situation-awareness/index.ts";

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
const executiveCard = runExecutiveDecisionCard({
  boilerHealth,
  operationalPriority: priority,
  engineeringOpportunity: opportunity,
  rootCauseReasoning: reasoning,
  crossDisciplineCorrelation: correlation,
  timeline,
  forecast: timeline.forecast,
  recommendations: reasoning.recommendedActions,
  signals: boilerHealth.signals,
});

const situation = runSituationAwareness({
  executiveDecisionCard: executiveCard,
  operationalPriority: priority,
  engineeringOpportunity: opportunity,
  boilerHealth,
  timeline,
  forecast: timeline.forecast,
  signals: boilerHealth.signals,
  crossDisciplineCorrelation: correlation,
});

console.log("=== SITUATION AWARENESS SMOKE TEST ===");
console.log("Situation:", situation.overallSituation);
console.log("Awareness:", situation.awarenessLevel);
console.log("Stability:", situation.stability);
console.log("Risk:", situation.riskLevel);
console.log("Urgency:", situation.urgency);
console.log("Headline:", situation.executiveHeadline);
console.log("Today Focus:", situation.todayFocus?.slice(0, 70) + "...");
console.log("Shift Focus:", situation.shiftFocus?.slice(0, 70) + "...");
console.log("Confidence:", situation.confidence + "%");
console.log("Critical systems:", situation.criticalSystems.length);
console.log("Positive systems:", situation.positiveSystems.length);
console.log("Degrading systems:", situation.degradingSystems.length);
console.log("Attention areas:", situation.attentionArea.length);
console.log("Key signals:", situation.keySignals.length);
console.log("Monitoring:", situation.recommendedMonitoring.length);
console.log("Rule:", situation.aiMetadata.situationRuleId);

const mc = mapToMissionControl(situation);
console.log("Mission Control banner:", mc.situationBanner.situation, mc.situationBanner.awarenessLevel);
console.log("Attention badge:", mc.attentionBadge.count, mc.attentionBadge.topArea);

const ws = mapToBoilerWorkspace(situation);
console.log("Workspace situation:", ws.situationCard.overallSituation);
console.log("Attention list:", ws.attentionList.length);

situation.attentionArea.slice(0, 4).forEach((a) => {
  console.log(`  [${a.severity}] ${a.label} (${a.source})`);
});

console.log("Query situation:", getSituation(situation));
console.log("Query risk:", getCurrentRisk(situation));
console.log("Query shift focus:", getShiftFocus(situation)?.slice(0, 50));
console.log("Query attention:", getAttentionAreas(situation).length);
