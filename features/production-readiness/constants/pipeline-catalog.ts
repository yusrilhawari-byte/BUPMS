import type { PipelineStage } from "@/features/production-readiness/types/readiness.types";

/** Complete BUPMS engineering intelligence pipeline catalog. */
export const PIPELINE_CATALOG: PipelineStage[] = [
  { id: "calculation", name: "Calculation", layer: "ENGINE", featureModule: "engineering-calculation", serviceExport: "calculationService", upstreamStageId: null },
  { id: "performance", name: "Performance", layer: "ENGINE", featureModule: "engineering-performance", serviceExport: "performanceService", upstreamStageId: "calculation" },
  { id: "rule", name: "Rule", layer: "ENGINE", featureModule: "engineering-rule", serviceExport: "ruleService", upstreamStageId: "performance" },
  { id: "finding", name: "Finding", layer: "ENGINE", featureModule: "engineering-finding", serviceExport: "findingService", upstreamStageId: "rule" },
  { id: "recommendation", name: "Recommendation", layer: "ENGINE", featureModule: "engineering-recommendation", serviceExport: "recommendationService", upstreamStageId: "finding" },
  { id: "knowledge", name: "Knowledge", layer: "ENGINE", featureModule: "engineering-knowledge", serviceExport: "knowledgeService", upstreamStageId: "recommendation" },
  { id: "prediction", name: "Prediction", layer: "ENGINE", featureModule: "engineering-prediction", serviceExport: "predictionService", upstreamStageId: "knowledge" },
  { id: "decision", name: "Decision", layer: "ENGINE", featureModule: "engineering-decision", serviceExport: "decisionService", upstreamStageId: "prediction" },
  { id: "work-order", name: "Work Order", layer: "ENGINE", featureModule: "engineering-work-order", serviceExport: "workOrderService", upstreamStageId: "decision" },
  { id: "automation", name: "Automation", layer: "ENGINE", featureModule: "engineering-automation", serviceExport: "automationService", upstreamStageId: "work-order" },
  { id: "execution-runtime", name: "Execution Runtime", layer: "ENGINE", featureModule: "engineering-execution-runtime", serviceExport: "executionRuntimeService", upstreamStageId: "automation" },
  { id: "monitoring", name: "Monitoring", layer: "ENGINE", featureModule: "engineering-monitoring", serviceExport: "monitoringService", upstreamStageId: "execution-runtime" },
  { id: "verification", name: "Verification", layer: "ENGINE", featureModule: "engineering-verification", serviceExport: "verificationService", upstreamStageId: "monitoring" },
  { id: "feedback", name: "Feedback", layer: "ENGINE", featureModule: "engineering-feedback", serviceExport: "feedbackService", upstreamStageId: "verification" },
  { id: "knowledge-reinjection", name: "Knowledge Reinjection", layer: "ENGINE", featureModule: "engineering-knowledge-reinjection", serviceExport: "knowledgeReinjectionService", upstreamStageId: "feedback" },
  { id: "adaptive-intelligence", name: "Adaptive Intelligence", layer: "ENGINE", featureModule: "engineering-adaptive-intelligence", serviceExport: "adaptiveIntelligenceService", upstreamStageId: "knowledge-reinjection" },
  { id: "ai-optimization", name: "AI Optimization", layer: "ENGINE", featureModule: "engineering-ai-optimization", serviceExport: "engineeringOptimizationService", upstreamStageId: "adaptive-intelligence" },
  { id: "plant-state", name: "Plant State", layer: "CAPABILITY", featureModule: "engineering-plant-state", serviceExport: "plantStateService", upstreamStageId: "ai-optimization" },
  { id: "digital-twin", name: "Digital Twin", layer: "CAPABILITY", featureModule: "digital-twin", serviceExport: "digitalTwinService", upstreamStageId: "plant-state" },
  { id: "fleet-intelligence", name: "Fleet Intelligence", layer: "CAPABILITY", featureModule: "fleet-intelligence", serviceExport: "fleetIntelligenceService", upstreamStageId: "digital-twin" },
  { id: "enterprise-intelligence", name: "Enterprise Intelligence", layer: "ORCHESTRATOR", featureModule: "enterprise-intelligence", serviceExport: "enterpriseIntelligenceService", upstreamStageId: "fleet-intelligence" },
];
