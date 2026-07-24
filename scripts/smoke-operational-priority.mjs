/**
 * Smoke test for Operational Priority Engine.
 * Run: npx --yes tsx scripts/smoke-operational-priority.mjs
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

console.log("=== OPERATIONAL PRIORITY SMOKE TEST ===");
console.log("Status:", priority.overallOperationalStatus);
console.log("Queue size:", priority.priorityQueue.length);
console.log("Top priority:", priority.topPriority?.title, priority.topPriority?.priority);
console.log("Top priority owner:", priority.topPriority?.owner);
console.log("Top priority window:", priority.topPriority?.targetWindow);
console.log("Top risk:", priority.topRisk?.title);
console.log("Today actions:", priority.todayActions.length);
console.log("Immediate:", priority.priorityQueue.filter((i) => i.category === "immediate").length);
console.log("Maintenance:", priority.maintenanceActions.length);
console.log("Confidence:", priority.confidence + "%");
console.log("Business priority:", priority.businessPriority.primaryCategory);
console.log("Executive:", priority.executiveSummary.narrative.slice(0, 120) + "...");
console.log("Merge trace:", priority.aiMetadata.mergeTrace.length, "merges");
console.log("Owner assignments:", priority.ownerAssignments.length);
priority.priorityQueue.slice(0, 5).forEach((i) => {
  console.log(`  [${i.priority}] ${i.title} — ${i.owner} (${i.targetWindow}) score=${i.priorityScore}`);
});
