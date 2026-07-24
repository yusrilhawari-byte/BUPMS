import type { AdaptiveTemplate } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";

/** Helper to create adaptive template. */
function createTemplate(
  id: string,
  code: string,
  title: string,
  category: AdaptiveTemplate["category"],
  engineeringCategory: string,
  baseWeight: number = 0.25,
  baseConfidence: number = 70,
  priorityBias: AdaptiveTemplate["priorityBias"] = "MEDIUM",
  learningRate: number = 0.1
): AdaptiveTemplate {
  return {
    id,
    code,
    title,
    description: `Adaptive template for ${title.toLowerCase()}.`,
    category,
    engineeringCategory,
    baseWeight,
    baseConfidence,
    priorityBias,
    learningRate,
    tags: [category.toLowerCase(), engineeringCategory],
  };
}

/** 35 seed adaptive templates. */
export const SEED_ADAPTIVE_TEMPLATES: AdaptiveTemplate[] = [
  // PLANT (5)
  createTemplate("ai-pl01", "AI-PLANT-001", "Combustion Plant Profile", "PLANT", "combustion", 0.3, 75, "HIGH"),
  createTemplate("ai-pl02", "AI-PLANT-002", "Boiler Plant Profile", "PLANT", "boiler", 0.28, 72, "HIGH"),
  createTemplate("ai-pl03", "AI-PLANT-003", "Steam Plant Profile", "PLANT", "steam", 0.25, 70, "MEDIUM"),
  createTemplate("ai-pl04", "AI-PLANT-004", "Water Treatment Plant Profile", "PLANT", "water", 0.22, 68, "MEDIUM"),
  createTemplate("ai-pl05", "AI-PLANT-005", "Operations Plant Profile", "PLANT", "operations", 0.27, 74, "HIGH"),

  // RECOMMENDATION (5)
  createTemplate("ai-rec01", "AI-REC-001", "Combustion Recommendation Learning", "RECOMMENDATION", "combustion", 0.26, 72, "HIGH"),
  createTemplate("ai-rec02", "AI-REC-002", "Safety Recommendation Learning", "RECOMMENDATION", "safety", 0.3, 80, "CRITICAL"),
  createTemplate("ai-rec03", "AI-REC-003", "Maintenance Recommendation Learning", "RECOMMENDATION", "maintenance", 0.24, 68, "MEDIUM"),
  createTemplate("ai-rec04", "AI-REC-004", "Energy Recommendation Learning", "RECOMMENDATION", "energy", 0.23, 70, "MEDIUM"),
  createTemplate("ai-rec05", "AI-REC-005", "Operations Recommendation Learning", "RECOMMENDATION", "operations", 0.25, 71, "HIGH"),

  // PREDICTION (5)
  createTemplate("ai-prd01", "AI-PRED-001", "Boiler Prediction Learning", "PREDICTION", "boiler", 0.26, 70, "HIGH"),
  createTemplate("ai-prd02", "AI-PRED-002", "Combustion Prediction Learning", "PREDICTION", "combustion", 0.25, 68, "MEDIUM"),
  createTemplate("ai-prd03", "AI-PRED-003", "Steam Prediction Learning", "PREDICTION", "steam", 0.24, 67, "MEDIUM"),
  createTemplate("ai-prd04", "AI-PRED-004", "Maintenance Prediction Learning", "PREDICTION", "maintenance", 0.23, 65, "MEDIUM"),
  createTemplate("ai-prd05", "AI-PRED-005", "Safety Prediction Learning", "PREDICTION", "safety", 0.28, 78, "CRITICAL"),

  // DECISION (5)
  createTemplate("ai-dec01", "AI-DEC-001", "Operations Decision Learning", "DECISION", "operations", 0.27, 73, "HIGH"),
  createTemplate("ai-dec02", "AI-DEC-002", "Maintenance Decision Learning", "DECISION", "maintenance", 0.25, 70, "MEDIUM"),
  createTemplate("ai-dec03", "AI-DEC-003", "Safety Decision Learning", "DECISION", "safety", 0.3, 82, "CRITICAL"),
  createTemplate("ai-dec04", "AI-DEC-004", "Shutdown Decision Learning", "DECISION", "shutdown", 0.28, 75, "CRITICAL"),
  createTemplate("ai-dec05", "AI-DEC-005", "Cost Decision Learning", "DECISION", "cost", 0.22, 68, "MEDIUM"),

  // BEHAVIOR (5)
  createTemplate("ai-beh01", "AI-BEHAVIOR-001", "Operator Behavior Learning", "BEHAVIOR", "operations", 0.2, 65, "MEDIUM"),
  createTemplate("ai-beh02", "AI-BEHAVIOR-002", "Maintenance Behavior Learning", "BEHAVIOR", "maintenance", 0.2, 63, "MEDIUM"),
  createTemplate("ai-beh03", "AI-BEHAVIOR-003", "Operational Habit Learning", "BEHAVIOR", "operations", 0.18, 62, "LOW"),
  createTemplate("ai-beh04", "AI-BEHAVIOR-004", "Failure Recurrence Learning", "BEHAVIOR", "general", 0.25, 70, "HIGH"),
  createTemplate("ai-beh05", "AI-BEHAVIOR-005", "Best Practice Learning", "BEHAVIOR", "general", 0.22, 75, "MEDIUM"),

  // CONFIDENCE (4)
  createTemplate("ai-conf01", "AI-CONFIDENCE-001", "Knowledge Confidence Adaptation", "CONFIDENCE", "general", 0.25, 70, "MEDIUM"),
  createTemplate("ai-conf02", "AI-CONFIDENCE-002", "Recommendation Confidence Adaptation", "CONFIDENCE", "general", 0.25, 72, "MEDIUM"),
  createTemplate("ai-conf03", "AI-CONFIDENCE-003", "Prediction Confidence Adaptation", "CONFIDENCE", "general", 0.25, 68, "MEDIUM"),
  createTemplate("ai-conf04", "AI-CONFIDENCE-004", "Decision Confidence Adaptation", "CONFIDENCE", "general", 0.25, 74, "HIGH"),

  // WEIGHT (3)
  createTemplate("ai-wgt01", "AI-WEIGHT-001", "Knowledge Weight Adaptation", "WEIGHT", "general", 0.25, 70, "MEDIUM"),
  createTemplate("ai-wgt02", "AI-WEIGHT-002", "Recommendation Weight Adaptation", "WEIGHT", "general", 0.25, 70, "MEDIUM"),
  createTemplate("ai-wgt03", "AI-WEIGHT-003", "Decision Weight Adaptation", "WEIGHT", "general", 0.25, 70, "MEDIUM"),

  // PRIORITY (3)
  createTemplate("ai-pri01", "AI-PRIORITY-001", "Risk-Based Priority Adaptation", "PRIORITY", "general", 0.25, 75, "HIGH"),
  createTemplate("ai-pri02", "AI-PRIORITY-002", "History-Based Priority Adaptation", "PRIORITY", "general", 0.25, 72, "MEDIUM"),
  createTemplate("ai-pri03", "AI-PRIORITY-003", "Learning-Based Priority Adaptation", "PRIORITY", "general", 0.25, 70, "MEDIUM"),
];
