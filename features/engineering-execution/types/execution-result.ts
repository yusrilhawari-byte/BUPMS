import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";
import type { PerformanceSnapshot } from "@/features/engineering-performance/types/performance.types";
import type { RuleEvaluationReport } from "@/features/engineering-rule/types/rule.types";
import type { FindingReport } from "@/features/engineering-finding/types/finding.types";
import type { RecommendationReport } from "@/features/engineering-recommendation/types/recommendation.types";
import type { KnowledgeReport } from "@/features/engineering-knowledge/types/knowledge.types";
import type { PredictionReport } from "@/features/engineering-prediction/types/prediction.types";
import type { DecisionReport } from "@/features/engineering-decision/types/decision.types";
import type { WorkOrderReport } from "@/features/engineering-work-order/types/work-order.types";
import type { AutomationReport } from "@/features/engineering-automation/types/automation.types";
import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import type { MonitoringReport } from "@/features/engineering-monitoring/types/monitoring.types";
import type { VerificationReport } from "@/features/engineering-verification/types/verification.types";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import type { EngineeringPlantStateReport } from "@/features/engineering-plant-state/types/plant-state.types";
import type { DigitalTwinReport } from "@/features/digital-twin/types/twin.types";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import type { EnterpriseIntelligenceReport } from "@/features/enterprise-intelligence/types/enterprise.types";

export type CalculationReport = {
  results: CalculationResult[];
  executedFormulas: number;
  observedPassThrough: number;
  timestamp: string;
};

export type ExecutionSummary = {
  totalStages: number;
  completedStages: number;
  failedStages: number;
  skippedStages: number;
  overallConfidence: number;
  headline: string;
};

export type EngineeringExecutionResult = {
  executionId: string;
  snapshotId: string;
  calculationReport: CalculationReport | null;
  performanceReport: PerformanceSnapshot | null;
  ruleReport: RuleEvaluationReport | null;
  findingReport: FindingReport | null;
  recommendationReport: RecommendationReport | null;
  knowledgeReport: KnowledgeReport | null;
  predictionReport: PredictionReport | null;
  decisionReport: DecisionReport | null;
  workOrderReport: WorkOrderReport | null;
  automationReport: AutomationReport | null;
  executionRuntimeReport: ExecutionRuntimeReport | null;
  monitoringReport: MonitoringReport | null;
  verificationReport: VerificationReport | null;
  feedbackReport: FeedbackReport | null;
  knowledgeReinjectionReport: KnowledgeReinjectionReport | null;
  adaptiveIntelligenceReport: AdaptiveIntelligenceReport | null;
  optimizationReport: EngineeringOptimizationReport | null;
  plantStateReport: EngineeringPlantStateReport | null;
  digitalTwinReport: DigitalTwinReport | null;
  fleetIntelligenceReport: FleetIntelligenceReport | null;
  enterpriseIntelligenceReport: EnterpriseIntelligenceReport | null;
  summary: ExecutionSummary | null;
};
