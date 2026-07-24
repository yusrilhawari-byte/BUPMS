/**
 * Smoke test for Explainability Engine.
 * Run: npx --yes tsx scripts/smoke-explainability.mjs
 */
import { runCombustionIntelligence } from "../features/engineering-disciplines/combustion/index.ts";
import { runFeedwaterIntelligence } from "../features/engineering-disciplines/feedwater/index.ts";
import { runSteamIntelligence } from "../features/engineering-disciplines/steam/index.ts";
import { runWaterTreatmentIntelligence } from "../features/engineering-disciplines/water-treatment/index.ts";
import { runBoilerHealthIndex } from "../features/engineering-health/boiler-health/index.ts";
import { runCrossDisciplineCorrelation } from "../shared/cross-discipline-correlation/index.ts";
import { runRootCauseReasoning } from "../shared/root-cause-reasoning/index.ts";
import { buildEngineeringExplanation } from "../shared/explainability/index.ts";

const equipmentId = "BLR-B-002";
const combustion = runCombustionIntelligence({ equipmentId });
const feedwater = runFeedwaterIntelligence({ equipmentId });
const steam = runSteamIntelligence({ equipmentId });
const waterTreatment = runWaterTreatmentIntelligence({ equipmentId });
const boilerHealth = runBoilerHealthIndex({ equipmentId });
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
});

const explanation = buildEngineeringExplanation({
  rootCauseReasoning: reasoning,
  crossDisciplineCorrelation: correlation,
  boilerHealth,
  recommendations: reasoning.recommendedActions,
  signals: boilerHealth.signals,
});

console.log("=== EXPLAINABILITY SMOKE TEST ===");
console.log("Title:", explanation.title);
console.log("Selected root cause:", explanation.selectedRootCause);
console.log("Confidence:", explanation.confidenceLevel, explanation.confidence + "%");
console.log("Matched rules:", explanation.matchedRules.length);
console.log("Supporting evidence:", explanation.supportingEvidence.length);
console.log("Contradicting evidence:", explanation.contradictingEvidence.length);
console.log("Alternative causes:", explanation.alternativeCauses.length);
console.log("Rejected reasons:", explanation.rejectedReasons.length);
console.log("Assumptions:", explanation.assumptions.length);
console.log("Narrative paragraphs:", explanation.engineeringNarrative.length);
console.log("Rule trace entries:", explanation.ruleTrace.length);
console.log("Recommended action:", explanation.recommendedAction);
console.log("Confidence factors:");
for (const f of explanation.confidenceBreakdown.factors) {
  console.log(`  ${f.label}: ${f.score}% (weight ${Math.round(f.weight * 100)}%)`);
}
