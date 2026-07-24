import type { FeedbackTemplate } from "@/features/engineering-feedback/types/feedback.types";

/** Helper to create feedback template. */
function createTemplate(
  id: string,
  code: string,
  title: string,
  category: FeedbackTemplate["category"],
  verificationCategories: FeedbackTemplate["verificationCategories"],
  engineeringCategory: string,
  equipment: string[],
  interval: string,
  confidence: number = 70
): FeedbackTemplate {
  return {
    id,
    code,
    title,
    description: `Feedback template for ${title.toLowerCase()}.`,
    category,
    verificationCategories,
    triggerConditions: ["verification_complete", "score_above_threshold"],
    baseConfidence: confidence,
    engineeringCategory,
    affectedEquipment: equipment,
    recommendedInterval: interval,
    tags: [category.toLowerCase(), engineeringCategory],
  };
}

/** 30 seed feedback templates — 5 per category. */
export const SEED_FEEDBACK_TEMPLATES: FeedbackTemplate[] = [
  // LESSON (5)
  createTemplate("fdb-l01", "FDB-LESSON-001", "Combustion Tuning Lesson", "LESSON", ["execution", "effectiveness"], "combustion", ["Burner", "Air System"], "After each tuning cycle", 80),
  createTemplate("fdb-l02", "FDB-LESSON-002", "Boiler Fouling Prevention Lesson", "LESSON", ["execution", "root-cause"], "boiler", ["Boiler", "Economizer"], "Monthly review", 75),
  createTemplate("fdb-l03", "FDB-LESSON-003", "Steam System Leak Lesson", "LESSON", ["execution", "improvement"], "steam", ["Steam Traps", "Steam Lines"], "Quarterly inspection", 70),
  createTemplate("fdb-l04", "FDB-LESSON-004", "SLA Compliance Lesson", "LESSON", ["sla", "compliance"], "operations", ["Operations Center"], "Weekly review", 85),
  createTemplate("fdb-l05", "FDB-LESSON-005", "Safety Execution Lesson", "LESSON", ["safety", "quality"], "safety", ["LOTO System", "Safety Interlocks"], "After each incident", 90),

  // PATTERN (5)
  createTemplate("fdb-p01", "FDB-PATTERN-001", "Repeated Boiler Fouling", "PATTERN", ["execution", "root-cause"], "boiler", ["Boiler", "Economizer"], "Continuous monitoring", 75),
  createTemplate("fdb-p02", "FDB-PATTERN-002", "Repeated Burner Tuning", "PATTERN", ["execution", "effectiveness"], "combustion", ["Burner"], "Continuous monitoring", 70),
  createTemplate("fdb-p03", "FDB-PATTERN-003", "Repeated Steam Leakage", "PATTERN", ["execution", "improvement"], "steam", ["Steam Traps"], "Continuous monitoring", 72),
  createTemplate("fdb-p04", "FDB-PATTERN-004", "Repeated High Blowdown", "PATTERN", ["execution", "sla"], "water", ["Blowdown System"], "Continuous monitoring", 68),
  createTemplate("fdb-p05", "FDB-PATTERN-005", "Repeated SLA Breach", "PATTERN", ["sla", "compliance"], "operations", ["Operations Center"], "Continuous monitoring", 80),

  // SKILL (5)
  createTemplate("fdb-s01", "FDB-SKILL-001", "Operator Execution Quality", "SKILL", ["execution", "effectiveness"], "operations", ["Shift Operators"], "Monthly assessment", 75),
  createTemplate("fdb-s02", "FDB-SKILL-002", "Supervisor Oversight Quality", "SKILL", ["execution", "quality"], "operations", ["Shift Supervisors"], "Monthly assessment", 78),
  createTemplate("fdb-s03", "FDB-SKILL-003", "Engineering Quality Assessment", "SKILL", ["effectiveness", "quality"], "engineering", ["Engineering Team"], "Quarterly assessment", 80),
  createTemplate("fdb-s04", "FDB-SKILL-004", "First-Time Success Rate", "SKILL", ["execution", "compliance"], "operations", ["All Personnel"], "Monthly assessment", 72),
  createTemplate("fdb-s05", "FDB-SKILL-005", "Repeat Work Rate Assessment", "SKILL", ["improvement", "root-cause"], "maintenance", ["Maintenance Team"], "Quarterly assessment", 70),

  // SOP (5)
  createTemplate("fdb-o01", "FDB-SOP-001", "Combustion SOP Evolution", "SOP", ["execution", "safety"], "combustion", ["Burner SOP"], "Annual review", 75),
  createTemplate("fdb-o02", "FDB-SOP-002", "Boiler Maintenance SOP", "SOP", ["execution", "improvement"], "boiler", ["Boiler PM SOP"], "Annual review", 72),
  createTemplate("fdb-o03", "FDB-SOP-003", "LOTO Safety SOP", "SOP", ["safety", "compliance"], "safety", ["LOTO SOP"], "Semi-annual review", 85),
  createTemplate("fdb-o04", "FDB-SOP-004", "Outage Planning SOP", "SOP", ["sla", "execution"], "operations", ["Outage SOP"], "Per outage cycle", 78),
  createTemplate("fdb-o05", "FDB-SOP-005", "Water Treatment SOP", "SOP", ["execution", "quality"], "water", ["Water Treatment SOP"], "Annual review", 70),

  // KNOWLEDGE (5)
  createTemplate("fdb-k01", "FDB-KNOWLEDGE-001", "Combustion Knowledge Feedback", "KNOWLEDGE", ["effectiveness", "execution"], "combustion", ["KB-CMB Articles"], "Quarterly review", 75),
  createTemplate("fdb-k02", "FDB-KNOWLEDGE-002", "Boiler Knowledge Feedback", "KNOWLEDGE", ["effectiveness", "root-cause"], "boiler", ["KB-BLR Articles"], "Quarterly review", 72),
  createTemplate("fdb-k03", "FDB-KNOWLEDGE-003", "Safety Knowledge Feedback", "KNOWLEDGE", ["safety", "compliance"], "safety", ["KB-SAF Articles"], "Quarterly review", 80),
  createTemplate("fdb-k04", "FDB-KNOWLEDGE-004", "SLA Knowledge Feedback", "KNOWLEDGE", ["sla", "compliance"], "operations", ["KB-OPS Articles"], "Quarterly review", 70),
  createTemplate("fdb-k05", "FDB-KNOWLEDGE-005", "Maintenance Knowledge Feedback", "KNOWLEDGE", ["improvement", "execution"], "maintenance", ["KB-MNT Articles"], "Quarterly review", 68),

  // LEARNING (5)
  createTemplate("fdb-g01", "FDB-LEARNING-001", "Overall Learning Maturity", "LEARNING", ["effectiveness", "compliance"], "general", ["Organization"], "Annual assessment", 80),
  createTemplate("fdb-g02", "FDB-LEARNING-002", "Execution Learning Progress", "LEARNING", ["execution", "effectiveness"], "operations", ["Execution Team"], "Quarterly assessment", 75),
  createTemplate("fdb-g03", "FDB-LEARNING-003", "Compliance Learning Progress", "LEARNING", ["compliance", "sla"], "operations", ["Compliance Team"], "Quarterly assessment", 78),
  createTemplate("fdb-g04", "FDB-LEARNING-004", "Improvement Learning Progress", "LEARNING", ["improvement", "root-cause"], "engineering", ["Engineering Team"], "Quarterly assessment", 72),
  createTemplate("fdb-g05", "FDB-LEARNING-005", "Safety Learning Progress", "LEARNING", ["safety", "quality"], "safety", ["Safety Team"], "Quarterly assessment", 85),
];
