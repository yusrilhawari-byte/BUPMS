/**
 * Smoke test for Root Cause Reasoning Engine.
 * Run: npx --yes tsx scripts/smoke-root-cause-reasoning.mjs
 */
import { runCombustionIntelligence } from "../features/engineering-disciplines/combustion/index.ts";
import { runFeedwaterIntelligence } from "../features/engineering-disciplines/feedwater/index.ts";
import { runSteamIntelligence } from "../features/engineering-disciplines/steam/index.ts";
import { runWaterTreatmentIntelligence } from "../features/engineering-disciplines/water-treatment/index.ts";
import { runBoilerHealthIndex } from "../features/engineering-health/boiler-health/index.ts";
import { runCrossDisciplineCorrelation } from "../shared/cross-discipline-correlation/index.ts";
import { runRootCauseReasoning } from "../shared/root-cause-reasoning/index.ts";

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

console.log("=== ROOT CAUSE REASONING SMOKE TEST ===");
console.log("Activated chains:", reasoning.reasoningChains.length);
console.log("Overall root cause:", reasoning.overallRootCause);
console.log(
  "Confidence:",
  reasoning.confidenceLevel,
  reasoning.confidence + "%"
);
console.log("Verification steps:", reasoning.verificationPlan.length);
console.log("Recommendations:", reasoning.recommendedActions.length);
console.log("Alternative causes:", reasoning.alternativeCauses.length);
for (const c of reasoning.reasoningChains) {
  console.log(
    "  -",
    c.observedProblem,
    "->",
    c.mostProbableCause,
    `(${c.confidence}%)`
  );
}
