/**
 * Engineering Reasoning Graph — core type contracts.
 * Knowledge graph metadata — no KPI calculations.
 */

import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";
import type { EngineeringRecommendation } from "../recommendations/recommendation";
import type { RootCauseReasoningResult } from "../root-cause-reasoning";
import type { EngineeringSignal } from "@/shared/signals";

export type ReasoningNodeType =
  | "kpi"
  | "capability"
  | "discipline"
  | "finding"
  | "recommendation"
  | "business-impact"
  | "asset"
  | "signal";

export type ReasoningEdgeType =
  | "causes"
  | "influences"
  | "depends-on"
  | "supports"
  | "contradicts"
  | "produces"
  | "consumes"
  | "improves"
  | "degrades";

export type ReasoningEdgeStrength = "weak" | "medium" | "strong" | "critical";

export type ReasoningGraphNode = {
  id: string;
  nodeType: ReasoningNodeType;
  label: string;
  description: string;
  sourceRef?: string;
  disciplineId?: string;
  equipmentId?: string;
  active?: boolean;
  confidence?: number;
};

export type ReasoningGraphEdge = {
  id: string;
  source: string;
  target: string;
  edgeType: ReasoningEdgeType;
  strength: ReasoningEdgeStrength;
  confidence: number;
  description: string;
  registryId?: string;
  chainId?: string;
};

export type ReasoningChain = {
  id: string;
  title: string;
  description: string;
  nodeIds: string[];
  edgeIds: string[];
  pathStrength: number;
  active: boolean;
};

export type CriticalPath = {
  id: string;
  title: string;
  nodes: ReasoningGraphNode[];
  edges: ReasoningGraphEdge[];
  pathStrength: number;
  businessImpactNodeId?: string;
};

export type ReasoningGraphPath = {
  nodes: ReasoningGraphNode[];
  edges: ReasoningGraphEdge[];
  pathStrength: number;
};

export type ReasoningGraphQueryOptions = {
  maxDepth?: number;
  edgeTypes?: ReasoningEdgeType[];
  minConfidence?: number;
  minStrength?: ReasoningEdgeStrength;
  activeOnly?: boolean;
};

export type ReasoningRegistryNode = {
  id: string;
  nodeType: ReasoningNodeType;
  label: string;
  description: string;
  sourceRef?: string;
  disciplineId?: string;
};

export type ReasoningRegistryEdge = {
  id: string;
  source: string;
  target: string;
  edgeType: ReasoningEdgeType;
  strength: ReasoningEdgeStrength;
  confidence: number;
  description: string;
  chainId?: string;
};

export type ReasoningRegistryChain = {
  id: string;
  title: string;
  description: string;
  nodeIds: string[];
};

export type ReasoningGraphAiMetadata = {
  assumptions: string[];
  formulaTrace: string[];
  ruleTrace: string[];
  chainTrace: string[];
  sourceModules: string[];
};

export type ReasoningGraphHistorianMetadata = {
  timestamp: string;
  equipmentId: string;
  boilerName: string;
  plantId?: string;
  snapshotId?: string;
  nodeCount: number;
  edgeCount: number;
  activeChainCount: number;
};

export type ReasoningGraphDigitalTwinMetadata = {
  assetContext: string | null;
  affectedAssets: string[];
  topologyDisciplines: string[];
};

export type EngineeringReasoningGraph = {
  id: string;
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  nodes: ReasoningGraphNode[];
  edges: ReasoningGraphEdge[];
  criticalPaths: CriticalPath[];
  reasoningChains: ReasoningChain[];
  affectedAssets: string[];
  affectedKPIs: string[];
  affectedDisciplines: string[];
  businessImpactPath: CriticalPath[];
  recommendationPath: ReasoningChain[];
  confidence: number;
  aiMetadata: ReasoningGraphAiMetadata;
  historianMetadata: ReasoningGraphHistorianMetadata;
  digitalTwinMetadata: ReasoningGraphDigitalTwinMetadata;
};

export type ReasoningGraphInput = {
  equipmentId?: string;
  boilerName?: string;
  timestamp?: string;
  rootCauseReasoning?: RootCauseReasoningResult;
  crossDisciplineCorrelation?: CrossDisciplineCorrelationResult;
  recommendations?: EngineeringRecommendation[];
  signals?: EngineeringSignal[];
  plantId?: string;
  snapshotId?: string;
};
