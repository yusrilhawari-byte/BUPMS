// Types
export type {
  DecisionPriority,
  DecisionUrgency,
  DecisionStrategy,
  ImplementationDifficulty,
  EngineeringDecision,
  ShutdownPlanItem,
  DecisionReport,
  DecisionTemplate,
  DecisionEvaluationContext,
  DecisionRankingInput,
} from "@/features/engineering-decision/types";

// Constants
export {
  DECISION_PRIORITY_WEIGHT,
  DECISION_URGENCY_SCORE,
  DECISION_RANK_WEIGHTS,
  ROI_IMMEDIATE_THRESHOLD,
  ROI_PLANNED_THRESHOLD,
  ROI_RISK_ACCEPTANCE_THRESHOLD,
  PAYBACK_LABELS,
  MAX_DECISION_SUMMARY_LINES,
} from "@/features/engineering-decision/constants";

// Shared
export {
  validateRecommendationReportInput,
  clamp,
  mapRecommendationPriority,
  mapActionPlanToUrgency,
} from "@/features/engineering-decision/shared";

// Priority
export {
  computeDecisionPriority,
  computeDecisionUrgency,
  computeDecisionScore,
  priorityEngine,
} from "@/features/engineering-decision/priority/priority.engine";

// ROI
export {
  computeROI,
  estimatePaybackPeriod,
  evaluateROI,
  classifyROITier,
  roiEngine,
} from "@/features/engineering-decision/roi/roi.engine";

// Risk Acceptance
export {
  evaluateRiskAcceptance,
  filterAcceptedRisks,
  shouldDefer,
  riskAcceptanceEngine,
} from "@/features/engineering-decision/risk-acceptance/risk-acceptance.engine";

// Ranking
export {
  computeDecisionRankScore,
  rankDecisions,
  filterByUrgency,
  filterByPriority,
  decisionRankingEngine,
} from "@/features/engineering-decision/ranking/decision-ranking.engine";

// Shutdown
export {
  buildShutdownPlan,
  requiresEmergencyShutdown,
  shutdownPlanner,
} from "@/features/engineering-decision/shutdown/shutdown.planner";

// Evaluator
export {
  buildEvaluationContext,
  evaluateRecommendation,
  evaluateRecommendations,
  evaluateTemplate,
  decisionEvaluator,
} from "@/features/engineering-decision/evaluator/decision.evaluator";

// Builders
export {
  buildDecisionsFromRecommendations,
  decisionBuilder,
} from "@/features/engineering-decision/builders/decision.builder";

export {
  buildDecisionQueues,
  decisionQueueBuilder,
} from "@/features/engineering-decision/builders/decision-queue.builder";

export {
  buildDecisionReport,
  decisionReportBuilder,
} from "@/features/engineering-decision/builders/decision-report.builder";

// Registry
export {
  DecisionRegistry,
  decisionRegistry,
} from "@/features/engineering-decision/registry/decision-registry";

export { SEED_DECISION_TEMPLATES } from "@/features/engineering-decision/registry/seed-decisions";

// Services
export {
  DecisionService,
  decisionService,
  buildDecisionReportFromRecommendations,
} from "@/features/engineering-decision/services/decision.service";
