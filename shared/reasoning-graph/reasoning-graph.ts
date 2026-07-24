/**
 * Engineering Reasoning Graph orchestrator.
 */

import {
  buildReasoningChains,
  computeGraphConfidence,
  extractAffectedAssets,
  extractAffectedDisciplines,
  extractAffectedKPIs,
  findBusinessImpactPath,
  findCriticalPath,
  findRecommendationPath,
} from "./critical-path";
import { buildGraphFromInput } from "./mapping";
import { REASONING_GRAPH_MODULE_METADATA } from "./metadata";
import type {
  EngineeringReasoningGraph,
  ReasoningGraphAiMetadata,
  ReasoningGraphDigitalTwinMetadata,
  ReasoningGraphHistorianMetadata,
  ReasoningGraphInput,
} from "./types";

export function buildEngineeringReasoningGraph(
  input: ReasoningGraphInput
): EngineeringReasoningGraph {
  const timestamp =
    input.timestamp ??
    input.rootCauseReasoning?.timestamp ??
    new Date().toISOString();
  const equipmentId =
    input.equipmentId ??
    input.rootCauseReasoning?.equipmentId ??
    "unknown";
  const boilerName =
    input.boilerName ??
    input.rootCauseReasoning?.boilerName ??
    equipmentId;

  const { nodes, edges, activeChainIds } = buildGraphFromInput(input);

  const partialGraph: EngineeringReasoningGraph = {
    id: `${REASONING_GRAPH_MODULE_METADATA.id}-${equipmentId}`,
    equipmentId,
    boilerName,
    timestamp,
    nodes,
    edges,
    criticalPaths: [],
    reasoningChains: [],
    affectedAssets: [],
    affectedKPIs: [],
    affectedDisciplines: [],
    businessImpactPath: [],
    recommendationPath: [],
    confidence: 0,
    aiMetadata: {
      assumptions: [],
      formulaTrace: [],
      ruleTrace: [],
      chainTrace: [],
      sourceModules: [],
    },
    historianMetadata: {
      timestamp,
      equipmentId,
      boilerName,
      nodeCount: nodes.length,
      edgeCount: edges.length,
      activeChainCount: 0,
    },
    digitalTwinMetadata: {
      assetContext: boilerName,
      affectedAssets: [],
      topologyDisciplines: [],
    },
  };

  const reasoningChains = buildReasoningChains(partialGraph, activeChainIds);
  const criticalPaths = findCriticalPath(partialGraph);
  const businessImpactPath = findBusinessImpactPath(partialGraph);
  const recommendationPath = findRecommendationPath(partialGraph);
  const confidence = computeGraphConfidence(partialGraph, activeChainIds);

  const chainTrace = reasoningChains
    .filter((c) => c.active)
    .map((c) => `${c.id}: ${c.title} (strength=${c.pathStrength})`);

  const ruleTrace = [
    ...(input.rootCauseReasoning?.aiMetadata.ruleTrace ?? []),
    ...(input.crossDisciplineCorrelation?.ruleTrace ?? []),
  ];

  const aiMetadata: ReasoningGraphAiMetadata = {
    assumptions: [
      "Reasoning graph consumes module outputs only — no KPI calculations.",
      "Registry-driven causal chains — no hardcoded paths in engine.",
      "KPI Graph remains separate — this is the engineering knowledge graph.",
      "Future AI models must traverse this graph for causal reasoning.",
    ],
    formulaTrace: [
      "No formulas evaluated — metadata graph from registry and module outputs.",
    ],
    ruleTrace,
    chainTrace,
    sourceModules: [
      "shared/kpi",
      "shared/cross-discipline-correlation",
      "shared/root-cause-reasoning",
      "shared/recommendations",
      "shared/signals",
    ],
  };

  const historianMetadata: ReasoningGraphHistorianMetadata = {
    timestamp,
    equipmentId,
    boilerName,
    plantId: input.plantId,
    snapshotId: input.snapshotId,
    nodeCount: nodes.length,
    edgeCount: edges.length,
    activeChainCount: activeChainIds.length,
  };

  const digitalTwinMetadata: ReasoningGraphDigitalTwinMetadata = {
    assetContext: boilerName,
    affectedAssets: extractAffectedAssets(partialGraph),
    topologyDisciplines: extractAffectedDisciplines(partialGraph),
  };

  return {
    ...partialGraph,
    criticalPaths,
    reasoningChains,
    affectedAssets: extractAffectedAssets(partialGraph),
    affectedKPIs: extractAffectedKPIs(partialGraph),
    affectedDisciplines: extractAffectedDisciplines(partialGraph),
    businessImpactPath,
    recommendationPath,
    confidence,
    aiMetadata,
    historianMetadata,
    digitalTwinMetadata,
  };
}

export { REASONING_GRAPH_MODULE_METADATA };
