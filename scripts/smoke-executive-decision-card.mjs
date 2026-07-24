/**
 * Smoke test for Executive Decision Card Engine.
 * Run: npx --yes tsx scripts/smoke-executive-decision-card.mjs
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
import {
  runExecutiveDecisionCard,
  getExecutiveHeadline,
  getExecutiveSummary,
  getHighlights,
  mapToMissionControl,
  mapToBoilerWorkspace,
} from "../shared/executive-decision-card/index.ts";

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

const card = runExecutiveDecisionCard({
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

console.log("=== EXECUTIVE DECISION CARD SMOKE TEST ===");
console.log("Status:", card.overallStatus);
console.log("Headline:", card.headline);
console.log("Health:", card.overallHealth);
console.log("Trend:", card.overallTrend);
console.log("Forecast:", card.overallForecast.slice(0, 60) + "...");
console.log("Confidence:", card.overallConfidence + "%");
console.log("Top Priority:", card.topPriority);
console.log("Top Opportunity:", card.topOpportunity);
console.log("Top Risk:", card.topRisk);
console.log("Top Root Cause:", card.topRootCause);
console.log("Today's Action:", card.recommendedTodayAction);
console.log("Owner:", card.recommendedOwner);
console.log("Window:", card.actionWindow);
console.log("Readiness:", card.operationalReadiness.readyForOperation ? "Ready" : "Action Required");
console.log("Summary:", card.executiveSummary.slice(0, 160) + "...");
console.log("Key Signals:", card.keySignals.length);
console.log("Recommendations:", card.topRecommendations.length);
console.log("Opportunities:", card.topOpportunities.length);
console.log("Evidence:", card.topEvidence.length);
console.log("Source modules:", card.aiMetadata.sourceModules.join(", "));

const mc = mapToMissionControl(card);
console.log("Mission Control Executive:", mc.executiveCard.headline);
console.log("Fleet Ranking score:", mc.fleetRankingCard.healthScore);

const ws = mapToBoilerWorkspace(card);
console.log("Workspace Today Focus:", ws.todaysFocus.action?.slice(0, 60));

console.log("Query headline:", getExecutiveHeadline(card));
console.log("Query summary words:", getExecutiveSummary(card).split(/\s+/).length);
console.log("Query highlights priority:", getHighlights(card).topPriority);
