import { CONFIGURATION_THRESHOLDS } from "@/features/production-readiness/constants/readiness-config";
import { PIPELINE_CATALOG } from "@/features/production-readiness/constants/pipeline-catalog";
import { calculationService } from "@/features/engineering-calculation/services/calculation.service";
import { performanceService } from "@/features/engineering-performance/services/performance.service";
import { ruleService } from "@/features/engineering-rule/services/rule.service";
import { findingService } from "@/features/engineering-finding/services/finding.service";
import { recommendationService } from "@/features/engineering-recommendation/services/recommendation.service";
import { knowledgeService } from "@/features/engineering-knowledge/services/knowledge.service";
import { predictionService } from "@/features/engineering-prediction/services/prediction.service";
import { decisionService } from "@/features/engineering-decision/services/decision.service";
import { workOrderService } from "@/features/engineering-work-order/services/work-order.service";
import { automationService } from "@/features/engineering-automation/services/automation.service";
import { executionRuntimeService } from "@/features/engineering-execution-runtime/services/execution-runtime.service";
import { monitoringService } from "@/features/engineering-monitoring/services/monitoring.service";
import { verificationService } from "@/features/engineering-verification/services/verification.service";
import { feedbackService } from "@/features/engineering-feedback/services/feedback.service";
import { knowledgeReinjectionService } from "@/features/engineering-knowledge-reinjection/services/knowledge-reinjection.service";
import { adaptiveIntelligenceService } from "@/features/engineering-adaptive-intelligence/services/adaptive-intelligence.service";
import { engineeringOptimizationService } from "@/features/engineering-ai-optimization/services/engineering-optimization.service";
import { plantStateService } from "@/features/engineering-plant-state/services/plant-state.service";
import { digitalTwinService } from "@/features/digital-twin/services/digital-twin.service";
import { fleetIntelligenceService } from "@/features/fleet-intelligence/services/fleet-intelligence.service";
import { enterpriseIntelligenceService } from "@/features/enterprise-intelligence/services/enterprise-intelligence.service";
import {
  buildValidationResult,
  createFinding,
} from "@/features/production-readiness/shared/validation.helper";
import type {
  PipelineStageValidation,
  ValidationResult,
} from "@/features/production-readiness/types/readiness.types";

/** Service registry map for pipeline validation. */
const SERVICE_MAP: Record<string, unknown> = {
  calculationService,
  performanceService,
  ruleService,
  findingService,
  recommendationService,
  knowledgeService,
  predictionService,
  decisionService,
  workOrderService,
  automationService,
  executionRuntimeService,
  monitoringService,
  verificationService,
  feedbackService,
  knowledgeReinjectionService,
  adaptiveIntelligenceService,
  engineeringOptimizationService,
  plantStateService,
  digitalTwinService,
  fleetIntelligenceService,
  enterpriseIntelligenceService,
};

/** Validates complete engineering intelligence pipeline. */
export function validatePipeline(): ValidationResult {
  const findings = [];
  const stageValidations: PipelineStageValidation[] = [];

  if (PIPELINE_CATALOG.length < CONFIGURATION_THRESHOLDS.minPipelineStages) {
    findings.push(
      createFinding(
        "pipeline-completeness",
        "FAIL",
        `Pipeline has ${PIPELINE_CATALOG.length} stages, minimum ${CONFIGURATION_THRESHOLDS.minPipelineStages} required`
      )
    );
  } else {
    findings.push(
      createFinding(
        "pipeline-completeness",
        "PASS",
        `Complete pipeline verified — ${PIPELINE_CATALOG.length} stages`
      )
    );
  }

  for (const stage of PIPELINE_CATALOG) {
    const service = SERVICE_MAP[stage.serviceExport];
    const registered = service !== undefined && service !== null;

    stageValidations.push({
      stage,
      status: registered ? "PASS" : "FAIL",
      registered,
      message: registered
        ? `${stage.name} service registered`
        : `${stage.name} service missing: ${stage.serviceExport}`,
    });

    findings.push(
      createFinding(
        "pipeline-stage",
        registered ? "PASS" : "FAIL",
        registered
          ? `Stage ${stage.name} (${stage.featureModule}) — service OK`
          : `Stage ${stage.name} — service ${stage.serviceExport} not found`,
        stage.upstreamStageId
          ? `Upstream: ${stage.upstreamStageId}`
          : "Pipeline entry point"
      )
    );
  }

  const chainValid = PIPELINE_CATALOG.every((stage, index) => {
    if (index === 0) return stage.upstreamStageId === null;
    return stage.upstreamStageId === PIPELINE_CATALOG[index - 1].id;
  });

  findings.push(
    createFinding(
      "pipeline-chain",
      chainValid ? "PASS" : "FAIL",
      chainValid
        ? "Pipeline chain integrity verified — strict sequential ordering"
        : "Pipeline chain ordering violation detected"
    )
  );

  return buildValidationResult(findings);
}

export const pipelineValidator = {
  validate: validatePipeline,
};
