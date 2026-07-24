import type { ReinjectionTemplate } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";

/** Helper to create reinjection template. */
function createTemplate(
  id: string,
  code: string,
  title: string,
  category: ReinjectionTemplate["category"],
  engineeringCategory: string,
  targetLayer: ReinjectionTemplate["targetLayer"],
  confidenceThreshold: number,
  promotionBoost: number = 10,
  retirementThreshold: number = 0.35
): ReinjectionTemplate {
  return {
    id,
    code,
    title,
    description: `Reinjection template for ${title.toLowerCase()}.`,
    category,
    engineeringCategory,
    targetLayer,
    triggerConditions: ["feedback_complete", "learning_score_available"],
    confidenceThreshold,
    promotionBoost,
    retirementThreshold,
    tags: [category.toLowerCase(), engineeringCategory],
  };
}

/** 30 seed reinjection templates. */
export const SEED_REINJECTION_TEMPLATES: ReinjectionTemplate[] = [
  // PROMOTION (8)
  createTemplate("kr-p01", "KR-PROMOTE-COMBUSTION", "Promote Combustion Knowledge", "PROMOTION", "combustion", "KNOWLEDGE", 75, 12),
  createTemplate("kr-p02", "KR-PROMOTE-WATER", "Promote Water Treatment Knowledge", "PROMOTION", "water", "KNOWLEDGE", 70, 10),
  createTemplate("kr-p03", "KR-PROMOTE-SAFETY", "Promote Safety Knowledge", "PROMOTION", "safety", "KNOWLEDGE", 80, 15),
  createTemplate("kr-p04", "KR-PROMOTE-STEAM", "Promote Steam System Knowledge", "PROMOTION", "steam", "KNOWLEDGE", 72, 10),
  createTemplate("kr-p05", "KR-PROMOTE-BOILER", "Promote Boiler Knowledge", "PROMOTION", "boiler", "KNOWLEDGE", 74, 11),
  createTemplate("kr-p06", "KR-PROMOTE-OPERATIONS", "Promote Operations Knowledge", "PROMOTION", "operations", "KNOWLEDGE", 70, 10),
  createTemplate("kr-p07", "KR-PROMOTE-MAINTENANCE", "Promote Maintenance Knowledge", "PROMOTION", "maintenance", "KNOWLEDGE", 68, 9),
  createTemplate("kr-p08", "KR-PROMOTE-ENERGY", "Promote Energy Knowledge", "PROMOTION", "energy", "KNOWLEDGE", 72, 10),

  // RETIREMENT (6)
  createTemplate("kr-r01", "KR-RETIRE-COMBUSTION", "Retire Obsolete Combustion Knowledge", "RETIREMENT", "combustion", "KNOWLEDGE", 0, 0, 0.35),
  createTemplate("kr-r02", "KR-RETIRE-WATER", "Retire Obsolete Water Knowledge", "RETIREMENT", "water", "KNOWLEDGE", 0, 0, 0.35),
  createTemplate("kr-r03", "KR-RETIRE-SAFETY", "Retire Obsolete Safety Knowledge", "RETIREMENT", "safety", "KNOWLEDGE", 0, 0, 0.3),
  createTemplate("kr-r04", "KR-RETIRE-STEAM", "Retire Obsolete Steam Knowledge", "RETIREMENT", "steam", "KNOWLEDGE", 0, 0, 0.35),
  createTemplate("kr-r05", "KR-RETIRE-BOILER", "Retire Obsolete Boiler Knowledge", "RETIREMENT", "boiler", "KNOWLEDGE", 0, 0, 0.35),
  createTemplate("kr-r06", "KR-RETIRE-OPERATIONS", "Retire Unused Operations Knowledge", "RETIREMENT", "operations", "KNOWLEDGE", 0, 0, 0.4),

  // CONFIDENCE (4)
  createTemplate("kr-c01", "KR-CALIBRATE-KNOWLEDGE", "Calibrate Knowledge Confidence", "CONFIDENCE", "general", "KNOWLEDGE", 60, 5),
  createTemplate("kr-c02", "KR-CALIBRATE-RECOMMENDATION", "Calibrate Recommendation Confidence", "CONFIDENCE", "general", "RECOMMENDATION", 60, 5),
  createTemplate("kr-c03", "KR-CALIBRATE-PREDICTION", "Calibrate Prediction Confidence", "CONFIDENCE", "general", "PREDICTION", 60, 5),
  createTemplate("kr-c04", "KR-CALIBRATE-DECISION", "Calibrate Decision Confidence", "CONFIDENCE", "general", "DECISION", 60, 5),

  // RECOMMENDATION (3)
  createTemplate("kr-rec01", "KR-UPDATE-RECOMMENDATION", "Update Recommendation Rank", "RECOMMENDATION", "general", "RECOMMENDATION", 65, 8),
  createTemplate("kr-rec02", "KR-UPDATE-REC-COMBUSTION", "Update Combustion Recommendations", "RECOMMENDATION", "combustion", "RECOMMENDATION", 70, 8),
  createTemplate("kr-rec03", "KR-UPDATE-REC-SAFETY", "Update Safety Recommendations", "RECOMMENDATION", "safety", "RECOMMENDATION", 75, 10),

  // PREDICTION (3)
  createTemplate("kr-prd01", "KR-UPDATE-PREDICTION", "Update Prediction Accuracy", "PREDICTION", "general", "PREDICTION", 65, 7),
  createTemplate("kr-prd02", "KR-UPDATE-PRD-BOILER", "Update Boiler Predictions", "PREDICTION", "boiler", "PREDICTION", 68, 7),
  createTemplate("kr-prd03", "KR-UPDATE-PRD-STEAM", "Update Steam Predictions", "PREDICTION", "steam", "PREDICTION", 68, 7),

  // DECISION (3)
  createTemplate("kr-dec01", "KR-UPDATE-DECISION", "Update Decision Strategy", "DECISION", "general", "DECISION", 65, 8),
  createTemplate("kr-dec02", "KR-UPDATE-DEC-OPERATIONS", "Update Operations Decisions", "DECISION", "operations", "DECISION", 70, 8),
  createTemplate("kr-dec03", "KR-UPDATE-DEC-MAINTENANCE", "Update Maintenance Decisions", "DECISION", "maintenance", "DECISION", 68, 7),

  // VERSIONING (2)
  createTemplate("kr-v01", "KR-VERSION-KNOWLEDGE", "Version Knowledge Articles", "VERSIONING", "general", "KNOWLEDGE", 50, 0),
  createTemplate("kr-v02", "KR-VERSION-SOP", "Version SOP Knowledge", "VERSIONING", "operations", "KNOWLEDGE", 50, 0),

  // EVOLUTION (1)
  createTemplate("kr-e01", "KR-KNOWLEDGE-EVOLUTION", "Track Knowledge Evolution", "EVOLUTION", "general", "KNOWLEDGE", 0, 0),
];
