/** Registry seed catalog for validation. */
export type RegistrySeedCatalogEntry = {
  registryName: string;
  registryCode: string;
  module: string;
  minTemplateCount: number;
  getTemplates: () => Array<{ id: string; code: string }>;
  getRegistryCount: () => number;
};

import { SEED_ADAPTIVE_TEMPLATES } from "@/features/engineering-adaptive-intelligence/registry/seed-adaptive";
import { adaptiveRegistry } from "@/features/engineering-adaptive-intelligence/registry/adaptive-registry";
import { SEED_OPTIMIZATION_TEMPLATES } from "@/features/engineering-ai-optimization/registry/seed-optimization";
import { optimizationRegistry } from "@/features/engineering-ai-optimization/registry/optimization-registry";
import { SEED_PLANT_TEMPLATES } from "@/features/engineering-plant-state/registry/seed-plant";
import { plantRegistry } from "@/features/engineering-plant-state/registry/plant-registry";
import { SEED_TWIN_TEMPLATES } from "@/features/digital-twin/registry/seed-twin";
import { twinRegistry } from "@/features/digital-twin/registry/twin-registry";
import { SEED_FLEET_TEMPLATES } from "@/features/fleet-intelligence/registry/seed-fleet";
import { fleetRegistry } from "@/features/fleet-intelligence/registry/fleet-registry";
import { SEED_ENTERPRISE_TEMPLATES } from "@/features/enterprise-intelligence/registry/seed-enterprise";
import { enterpriseRegistry } from "@/features/enterprise-intelligence/registry/enterprise-registry";
import { SEED_REINJECTION_TEMPLATES } from "@/features/engineering-knowledge-reinjection/registry/seed-reinjection";
import { reinjectionRegistry } from "@/features/engineering-knowledge-reinjection/registry/reinjection-registry";
import { SEED_FEEDBACK_TEMPLATES } from "@/features/engineering-feedback/registry/seed-feedback";
import { feedbackRegistry } from "@/features/engineering-feedback/registry/feedback-registry";
import { SEED_VERIFICATION_TEMPLATES } from "@/features/engineering-verification/registry/seed-verification";
import { verificationRegistry } from "@/features/engineering-verification/registry/verification-registry";
import { SEED_MONITORING_TEMPLATES } from "@/features/engineering-monitoring/registry/seed-monitoring";
import { monitoringRegistry } from "@/features/engineering-monitoring/registry/monitoring-registry";
import { SEED_RUNTIME_TEMPLATES } from "@/features/engineering-execution-runtime/registry/seed-runtime";
import { runtimeRegistry } from "@/features/engineering-execution-runtime/registry/runtime-registry";
import { SEED_AUTOMATION_TEMPLATES } from "@/features/engineering-automation/registry/seed-automation";
import { automationRegistry } from "@/features/engineering-automation/registry/automation-registry";
import { SEED_WORK_ORDER_TEMPLATES } from "@/features/engineering-work-order/registry/seed-work-orders";
import { workOrderRegistry } from "@/features/engineering-work-order/registry/work-order-registry";
import { SEED_DECISION_TEMPLATES } from "@/features/engineering-decision/registry/seed-decisions";
import { decisionRegistry } from "@/features/engineering-decision/registry/decision-registry";
import { SEED_PREDICTION_TEMPLATES } from "@/features/engineering-prediction/registry/seed-predictions";
import { predictionRegistry } from "@/features/engineering-prediction/registry/prediction-registry";
import { SEED_KNOWLEDGE_TEMPLATES } from "@/features/engineering-knowledge/registry/seed-knowledge";
import { knowledgeRegistry } from "@/features/engineering-knowledge/registry/knowledge-registry";
import { SEED_RECOMMENDATION_TEMPLATES } from "@/features/engineering-recommendation/registry/seed-recommendations";
import { recommendationRegistry } from "@/features/engineering-recommendation/registry/recommendation-registry";
import { SEED_FINDING_TEMPLATES } from "@/features/engineering-finding/registry/seed-findings";
import { findingRegistry } from "@/features/engineering-finding/registry/finding-registry";
import { SEED_RULES } from "@/features/engineering-rule/definitions/seed-rules";
import { ruleRegistry } from "@/features/engineering-rule/registry/rule-registry";
import { formulaRegistry } from "@/features/engineering-calculation/registry/formula-registry";
import { performanceRegistry } from "@/features/engineering-performance/registry/performance-registry";

/** Complete registry catalog for production validation. */
export const REGISTRY_CATALOG: RegistrySeedCatalogEntry[] = [
  { registryName: "Formula Registry", registryCode: "REG-CALC", module: "engineering-calculation", minTemplateCount: 1, getTemplates: () => formulaRegistry.list().map((f) => ({ id: f.name, code: f.name })), getRegistryCount: () => formulaRegistry.count() },
  { registryName: "Performance Registry", registryCode: "REG-PERF", module: "engineering-performance", minTemplateCount: 1, getTemplates: () => performanceRegistry.listEngines().map((e) => ({ id: e.name, code: e.name })), getRegistryCount: () => performanceRegistry.count() },
  { registryName: "Rule Registry", registryCode: "REG-RULE", module: "engineering-rule", minTemplateCount: 1, getTemplates: () => SEED_RULES.map((r) => ({ id: r.id, code: r.code })), getRegistryCount: () => ruleRegistry.count() },
  { registryName: "Finding Registry", registryCode: "REG-FIND", module: "engineering-finding", minTemplateCount: 1, getTemplates: () => SEED_FINDING_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => findingRegistry.count() },
  { registryName: "Recommendation Registry", registryCode: "REG-REC", module: "engineering-recommendation", minTemplateCount: 1, getTemplates: () => SEED_RECOMMENDATION_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => recommendationRegistry.count() },
  { registryName: "Knowledge Registry", registryCode: "REG-KNOW", module: "engineering-knowledge", minTemplateCount: 1, getTemplates: () => SEED_KNOWLEDGE_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => knowledgeRegistry.count() },
  { registryName: "Prediction Registry", registryCode: "REG-PRED", module: "engineering-prediction", minTemplateCount: 1, getTemplates: () => SEED_PREDICTION_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => predictionRegistry.count() },
  { registryName: "Decision Registry", registryCode: "REG-DEC", module: "engineering-decision", minTemplateCount: 1, getTemplates: () => SEED_DECISION_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => decisionRegistry.count() },
  { registryName: "Work Order Registry", registryCode: "REG-WO", module: "engineering-work-order", minTemplateCount: 1, getTemplates: () => SEED_WORK_ORDER_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => workOrderRegistry.count() },
  { registryName: "Automation Registry", registryCode: "REG-AUTO", module: "engineering-automation", minTemplateCount: 1, getTemplates: () => SEED_AUTOMATION_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => automationRegistry.count() },
  { registryName: "Runtime Registry", registryCode: "REG-RT", module: "engineering-execution-runtime", minTemplateCount: 1, getTemplates: () => SEED_RUNTIME_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => runtimeRegistry.count() },
  { registryName: "Monitoring Registry", registryCode: "REG-MON", module: "engineering-monitoring", minTemplateCount: 1, getTemplates: () => SEED_MONITORING_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => monitoringRegistry.count() },
  { registryName: "Verification Registry", registryCode: "REG-VER", module: "engineering-verification", minTemplateCount: 1, getTemplates: () => SEED_VERIFICATION_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => verificationRegistry.count() },
  { registryName: "Feedback Registry", registryCode: "REG-FB", module: "engineering-feedback", minTemplateCount: 1, getTemplates: () => SEED_FEEDBACK_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => feedbackRegistry.count() },
  { registryName: "Reinjection Registry", registryCode: "REG-REIN", module: "engineering-knowledge-reinjection", minTemplateCount: 1, getTemplates: () => SEED_REINJECTION_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => reinjectionRegistry.count() },
  { registryName: "Adaptive Registry", registryCode: "REG-ADAPT", module: "engineering-adaptive-intelligence", minTemplateCount: 35, getTemplates: () => SEED_ADAPTIVE_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => adaptiveRegistry.count() },
  { registryName: "Optimization Registry", registryCode: "REG-OPT", module: "engineering-ai-optimization", minTemplateCount: 35, getTemplates: () => SEED_OPTIMIZATION_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => optimizationRegistry.count() },
  { registryName: "Plant Registry", registryCode: "REG-PLANT", module: "engineering-plant-state", minTemplateCount: 35, getTemplates: () => SEED_PLANT_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => plantRegistry.count() },
  { registryName: "Twin Registry", registryCode: "REG-TWIN", module: "digital-twin", minTemplateCount: 40, getTemplates: () => SEED_TWIN_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => twinRegistry.count() },
  { registryName: "Fleet Registry", registryCode: "REG-FLEET", module: "fleet-intelligence", minTemplateCount: 45, getTemplates: () => SEED_FLEET_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => fleetRegistry.count() },
  { registryName: "Enterprise Registry", registryCode: "REG-ENT", module: "enterprise-intelligence", minTemplateCount: 55, getTemplates: () => SEED_ENTERPRISE_TEMPLATES.map((t) => ({ id: t.id, code: t.code })), getRegistryCount: () => enterpriseRegistry.count() },
];

/** Runtime service catalog. */
export const RUNTIME_SERVICE_CATALOG = [
  { serviceName: "calculationService", module: "engineering-calculation", category: "ENGINE" as const },
  { serviceName: "performanceService", module: "engineering-performance", category: "ENGINE" as const },
  { serviceName: "ruleService", module: "engineering-rule", category: "ENGINE" as const },
  { serviceName: "findingService", module: "engineering-finding", category: "ENGINE" as const },
  { serviceName: "recommendationService", module: "engineering-recommendation", category: "ENGINE" as const },
  { serviceName: "knowledgeService", module: "engineering-knowledge", category: "ENGINE" as const },
  { serviceName: "predictionService", module: "engineering-prediction", category: "ENGINE" as const },
  { serviceName: "decisionService", module: "engineering-decision", category: "ENGINE" as const },
  { serviceName: "workOrderService", module: "engineering-work-order", category: "ENGINE" as const },
  { serviceName: "automationService", module: "engineering-automation", category: "ENGINE" as const },
  { serviceName: "executionRuntimeService", module: "engineering-execution-runtime", category: "ENGINE" as const },
  { serviceName: "monitoringService", module: "engineering-monitoring", category: "ENGINE" as const },
  { serviceName: "verificationService", module: "engineering-verification", category: "ENGINE" as const },
  { serviceName: "feedbackService", module: "engineering-feedback", category: "ENGINE" as const },
  { serviceName: "knowledgeReinjectionService", module: "engineering-knowledge-reinjection", category: "ENGINE" as const },
  { serviceName: "adaptiveIntelligenceService", module: "engineering-adaptive-intelligence", category: "ENGINE" as const },
  { serviceName: "engineeringOptimizationService", module: "engineering-ai-optimization", category: "ENGINE" as const },
  { serviceName: "plantStateService", module: "engineering-plant-state", category: "CAPABILITY" as const },
  { serviceName: "digitalTwinService", module: "digital-twin", category: "CAPABILITY" as const },
  { serviceName: "fleetIntelligenceService", module: "fleet-intelligence", category: "CAPABILITY" as const },
  { serviceName: "enterpriseIntelligenceService", module: "enterprise-intelligence", category: "ORCHESTRATOR" as const },
  { serviceName: "productionReadinessService", module: "production-readiness", category: "PLATFORM" as const },
];
