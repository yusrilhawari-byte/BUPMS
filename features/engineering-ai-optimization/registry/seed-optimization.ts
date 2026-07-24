import type { OptimizationTemplate } from "@/features/engineering-ai-optimization/types/optimization.types";

/** Helper to create optimization template. */
function createTemplate(
  id: string,
  code: string,
  title: string,
  category: OptimizationTemplate["category"],
  engineeringCategory: string,
  baseScore: number = 70,
  optimizationFactor: number = 0.15,
  priorityBias: OptimizationTemplate["priorityBias"] = "MEDIUM"
): OptimizationTemplate {
  return {
    id,
    code,
    title,
    description: `Optimization template for ${title.toLowerCase()}.`,
    category,
    engineeringCategory,
    baseScore,
    optimizationFactor,
    priorityBias,
    tags: [category.toLowerCase(), engineeringCategory],
  };
}

/** 40 seed optimization templates. */
export const SEED_OPTIMIZATION_TEMPLATES: OptimizationTemplate[] = [
  // RECOMMENDATION (5)
  createTemplate("opt-rec01", "OPT-REC-001", "Combustion Recommendation Optimization", "RECOMMENDATION", "combustion", 72, 0.16, "HIGH"),
  createTemplate("opt-rec02", "OPT-REC-002", "Safety Recommendation Optimization", "RECOMMENDATION", "safety", 85, 0.2, "CRITICAL"),
  createTemplate("opt-rec03", "OPT-REC-003", "Maintenance Recommendation Optimization", "RECOMMENDATION", "maintenance", 68, 0.14, "MEDIUM"),
  createTemplate("opt-rec04", "OPT-REC-004", "Energy Recommendation Optimization", "RECOMMENDATION", "energy", 70, 0.15, "MEDIUM"),
  createTemplate("opt-rec05", "OPT-REC-005", "Operations Recommendation Optimization", "RECOMMENDATION", "operations", 74, 0.17, "HIGH"),

  // PREDICTION (5)
  createTemplate("opt-prd01", "OPT-PRED-001", "Boiler Prediction Optimization", "PREDICTION", "boiler", 70, 0.15, "HIGH"),
  createTemplate("opt-prd02", "OPT-PRED-002", "Combustion Prediction Optimization", "PREDICTION", "combustion", 68, 0.14, "MEDIUM"),
  createTemplate("opt-prd03", "OPT-PRED-003", "Steam Prediction Optimization", "PREDICTION", "steam", 67, 0.13, "MEDIUM"),
  createTemplate("opt-prd04", "OPT-PRED-004", "Maintenance Prediction Optimization", "PREDICTION", "maintenance", 65, 0.12, "MEDIUM"),
  createTemplate("opt-prd05", "OPT-PRED-005", "Safety Prediction Optimization", "PREDICTION", "safety", 82, 0.18, "CRITICAL"),

  // DECISION (5)
  createTemplate("opt-dec01", "OPT-DEC-001", "Operations Decision Optimization", "DECISION", "operations", 73, 0.16, "HIGH"),
  createTemplate("opt-dec02", "OPT-DEC-002", "Maintenance Decision Optimization", "DECISION", "maintenance", 70, 0.14, "MEDIUM"),
  createTemplate("opt-dec03", "OPT-DEC-003", "Safety Decision Optimization", "DECISION", "safety", 84, 0.2, "CRITICAL"),
  createTemplate("opt-dec04", "OPT-DEC-004", "Shutdown Decision Optimization", "DECISION", "shutdown", 76, 0.17, "CRITICAL"),
  createTemplate("opt-dec05", "OPT-DEC-005", "Cost Decision Optimization", "DECISION", "cost", 68, 0.13, "MEDIUM"),

  // PRIORITY (4)
  createTemplate("opt-pri01", "OPT-PRIORITY-001", "Risk-Based Priority Optimization", "PRIORITY", "general", 75, 0.16, "HIGH"),
  createTemplate("opt-pri02", "OPT-PRIORITY-002", "History-Based Priority Optimization", "PRIORITY", "general", 72, 0.14, "MEDIUM"),
  createTemplate("opt-pri03", "OPT-PRIORITY-003", "Learning-Based Priority Optimization", "PRIORITY", "general", 70, 0.15, "MEDIUM"),
  createTemplate("opt-pri04", "OPT-PRIORITY-004", "Verification-Based Priority Optimization", "PRIORITY", "general", 74, 0.16, "HIGH"),

  // WEIGHT (4)
  createTemplate("opt-wgt01", "OPT-WEIGHT-001", "Knowledge Weight Optimization", "WEIGHT", "general", 70, 0.12, "MEDIUM"),
  createTemplate("opt-wgt02", "OPT-WEIGHT-002", "Recommendation Weight Optimization", "WEIGHT", "general", 72, 0.13, "MEDIUM"),
  createTemplate("opt-wgt03", "OPT-WEIGHT-003", "Prediction Weight Optimization", "WEIGHT", "general", 68, 0.12, "MEDIUM"),
  createTemplate("opt-wgt04", "OPT-WEIGHT-004", "Decision Weight Optimization", "WEIGHT", "general", 71, 0.13, "MEDIUM"),

  // CONFIDENCE (4)
  createTemplate("opt-conf01", "OPT-CONFIDENCE-001", "Knowledge Confidence Optimization", "CONFIDENCE", "general", 70, 0.14, "MEDIUM"),
  createTemplate("opt-conf02", "OPT-CONFIDENCE-002", "Recommendation Confidence Optimization", "CONFIDENCE", "general", 72, 0.15, "MEDIUM"),
  createTemplate("opt-conf03", "OPT-CONFIDENCE-003", "Prediction Confidence Optimization", "CONFIDENCE", "general", 68, 0.14, "MEDIUM"),
  createTemplate("opt-conf04", "OPT-CONFIDENCE-004", "Decision Confidence Optimization", "CONFIDENCE", "general", 74, 0.16, "HIGH"),

  // RESOURCE (4)
  createTemplate("opt-res01", "OPT-RESOURCE-001", "Operator Resource Optimization", "RESOURCE", "operations", 65, 0.12, "MEDIUM"),
  createTemplate("opt-res02", "OPT-RESOURCE-002", "Maintenance Resource Optimization", "RESOURCE", "maintenance", 68, 0.13, "MEDIUM"),
  createTemplate("opt-res03", "OPT-RESOURCE-003", "Shutdown Window Optimization", "RESOURCE", "shutdown", 72, 0.15, "HIGH"),
  createTemplate("opt-res04", "OPT-RESOURCE-004", "Engineering Resource Optimization", "RESOURCE", "general", 70, 0.14, "MEDIUM"),

  // RISK (4)
  createTemplate("opt-rsk01", "OPT-RISK-001", "Risk Acceptance Optimization", "RISK", "general", 75, 0.16, "HIGH"),
  createTemplate("opt-rsk02", "OPT-RISK-002", "Maintenance Timing Optimization", "RISK", "maintenance", 72, 0.15, "MEDIUM"),
  createTemplate("opt-rsk03", "OPT-RISK-003", "Operational Strategy Optimization", "RISK", "operations", 70, 0.14, "MEDIUM"),
  createTemplate("opt-rsk04", "OPT-RISK-004", "Failure Prevention Optimization", "RISK", "general", 78, 0.17, "CRITICAL"),

  // STRATEGY (5)
  createTemplate("opt-str01", "OPT-STRATEGY-001", "Fuel Optimization Strategy", "STRATEGY", "energy", 80, 0.18, "HIGH"),
  createTemplate("opt-str02", "OPT-STRATEGY-002", "Reliability Optimization Strategy", "STRATEGY", "general", 85, 0.2, "CRITICAL"),
  createTemplate("opt-str03", "OPT-STRATEGY-003", "Availability Optimization Strategy", "STRATEGY", "operations", 78, 0.17, "HIGH"),
  createTemplate("opt-str04", "OPT-STRATEGY-004", "Maintenance Optimization Strategy", "STRATEGY", "maintenance", 76, 0.16, "HIGH"),
  createTemplate("opt-str05", "OPT-STRATEGY-005", "Safety Optimization Strategy", "STRATEGY", "safety", 90, 0.22, "CRITICAL"),
  createTemplate("opt-str06", "OPT-STRATEGY-006", "Production Optimization Strategy", "STRATEGY", "operations", 82, 0.19, "HIGH"),
];
