/**
 * Smoke test for Engineering Reasoning Graph.
 * Run: npx --yes tsx scripts/smoke-reasoning-graph.mjs
 */
import { runCombustionIntelligence } from "../features/engineering-disciplines/combustion/index.ts";
import { runFeedwaterIntelligence } from "../features/engineering-disciplines/feedwater/index.ts";
import { runSteamIntelligence } from "../features/engineering-disciplines/steam/index.ts";
import { runWaterTreatmentIntelligence } from "../features/engineering-disciplines/water-treatment/index.ts";
import { runBoilerHealthIndex } from "../features/engineering-health/boiler-health/index.ts";
import { runCrossDisciplineCorrelation } from "../shared/cross-discipline-correlation/index.ts";
import { runRootCauseReasoning } from "../shared/root-cause-reasoning/index.ts";
import {
  buildEngineeringReasoningGraph,
  findCriticalPath,
  findBusinessImpactPath,
  findShortestReasoningPath,
  findUpstream,
  findDownstream,
} from "../shared/reasoning-graph/index.ts";

const equipmentId = "BLR-B-002";
const combustion = runCombustionIntelligence({ equipmentId });
const feedwater = runFeedwaterIntelligence({ equipmentId });
const steam = runSteamIntelligence({ equipmentId });
const waterTreatment = runWaterTreatmentIntelligence({ equipmentId });
const boilerHealth = runBoilerHealthIndex({ equipmentId });
const correlation = runCrossDisciplineCorrelation({
  combustion, feedwater, steam, waterTreatment, boilerHealth,
});
const reasoning = runRootCauseReasoning({
  combustion, feedwater, steam, waterTreatment,
  crossDisciplineCorrelation: correlation,
});

const graph = buildEngineeringReasoningGraph({
  rootCauseReasoning: reasoning,
  crossDisciplineCorrelation: correlation,
  recommendations: reasoning.recommendedActions,
  signals: boilerHealth.signals,
});

console.log("=== REASONING GRAPH SMOKE TEST ===");
console.log("Nodes:", graph.nodes.length);
console.log("Edges:", graph.edges.length);
console.log("Active chains:", graph.reasoningChains.filter((c) => c.active).length);
console.log("Critical paths:", graph.criticalPaths.length);
console.log("Business impact paths:", graph.businessImpactPath.length);
console.log("Recommendation paths:", graph.recommendationPath.length);
console.log("Affected KPIs:", graph.affectedKPIs.length);
console.log("Affected disciplines:", graph.affectedDisciplines.join(", "));
console.log("Confidence:", graph.confidence + "%");

const hardnessPath = findShortestReasoningPath(
  "kpi-water-hardness",
  "business-loss",
  graph
);
console.log("Hardness→Business path:", hardnessPath ? hardnessPath.nodes.map((n) => n.label).join(" → ") : "none");

const condensatePath = findShortestReasoningPath(
  "kpi-condensate-return",
  "business-production-cost",
  graph
);
console.log("Condensate→Production path:", condensatePath ? condensatePath.nodes.map((n) => n.label).join(" → ") : "none");

console.log("Upstream from hardness:", findUpstream("kpi-boiler-efficiency", graph).map((n) => n.label).join(", "));
console.log("Downstream from condensate:", findDownstream("kpi-condensate-return", graph).map((n) => n.label).join(", "));
console.log("Critical path titles:", findCriticalPath(graph).map((p) => p.title).join("; "));
