import { calculationAdapter } from "./calculation.adapter";
import { performanceAdapter } from "./performance.adapter";
import { ruleAdapter } from "./rule.adapter";
import { findingAdapter } from "./finding.adapter";
import { recommendationAdapter } from "./recommendation.adapter";
import { knowledgeAdapter } from "./knowledge.adapter";
import { predictionAdapter } from "./prediction.adapter";
import { decisionAdapter } from "./decision.adapter";
import { workorderAdapter } from "./workorder.adapter";
import { automationAdapter } from "./automation.adapter";
import { runtimeAdapter } from "./runtime.adapter";
import { monitoringAdapter } from "./monitoring.adapter";
import { verificationAdapter } from "./verification.adapter";
import { feedbackAdapter } from "./feedback.adapter";
import { reinjectionAdapter } from "./reinjection.adapter";
import { adaptiveAdapter } from "./adaptive.adapter";
import { optimizationAdapter } from "./optimization.adapter";
import { plantStateAdapter } from "./plant-state.adapter";
import { digitalTwinAdapter } from "./digital-twin.adapter";
import { fleetAdapter } from "./fleet.adapter";
import { enterpriseAdapter } from "./enterprise.adapter";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import type { EngineeringExecutionResult, PipelineStageId } from "@/features/engineering-execution/types";

/** Registry-driven adapter map — one adapter per pipeline stage. */
export const ADAPTER_REGISTRY: Record<PipelineStageId, StageAdapter> = {
  calculation: calculationAdapter,
  performance: performanceAdapter,
  rule: ruleAdapter,
  finding: findingAdapter,
  recommendation: recommendationAdapter,
  knowledge: knowledgeAdapter,
  prediction: predictionAdapter,
  decision: decisionAdapter,
  "work-order": workorderAdapter,
  automation: automationAdapter,
  "execution-runtime": runtimeAdapter,
  monitoring: monitoringAdapter,
  verification: verificationAdapter,
  feedback: feedbackAdapter,
  "knowledge-reinjection": reinjectionAdapter,
  "adaptive-intelligence": adaptiveAdapter,
  "ai-optimization": optimizationAdapter,
  "engineering-plant-state": plantStateAdapter,
  "digital-twin": digitalTwinAdapter,
  "fleet-intelligence": fleetAdapter,
  "enterprise-intelligence": enterpriseAdapter,
};

export function getStageAdapter(stageId: PipelineStageId): StageAdapter {
  const adapter = ADAPTER_REGISTRY[stageId];
  if (!adapter) {
    throw new Error(`No adapter registered for stage "${stageId}".`);
  }
  return adapter;
}

export function executeAdapter(
  stageId: PipelineStageId,
  ctx: AdapterContext
): AdapterResult {
  return getStageAdapter(stageId).execute(ctx);
}

export function createEmptyExecutionResult(
  executionId: string,
  snapshotId: string
): EngineeringExecutionResult {
  return {
    executionId,
    snapshotId,
    calculationReport: null,
    performanceReport: null,
    ruleReport: null,
    findingReport: null,
    recommendationReport: null,
    knowledgeReport: null,
    predictionReport: null,
    decisionReport: null,
    workOrderReport: null,
    automationReport: null,
    executionRuntimeReport: null,
    monitoringReport: null,
    verificationReport: null,
    feedbackReport: null,
    knowledgeReinjectionReport: null,
    adaptiveIntelligenceReport: null,
    optimizationReport: null,
    plantStateReport: null,
    digitalTwinReport: null,
    fleetIntelligenceReport: null,
    enterpriseIntelligenceReport: null,
    summary: null,
  };
}

export function mergeExecutionResults(
  current: EngineeringExecutionResult,
  patch: Partial<EngineeringExecutionResult>
): EngineeringExecutionResult {
  return { ...current, ...patch };
}
