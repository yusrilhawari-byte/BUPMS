import type { MaturityLevel } from "@/features/engineering-feedback/types/feedback.types";

/** Maturity level thresholds (learning score). */
export const MATURITY_THRESHOLDS: { min: number; level: MaturityLevel }[] = [
  { min: 90, level: "Optimizing" },
  { min: 75, level: "Quantitatively Managed" },
  { min: 55, level: "Defined" },
  { min: 35, level: "Managed" },
  { min: 0, level: "Initial" },
];

/** Learning score weight factors. */
export const LEARNING_SCORE_WEIGHTS = {
  verificationScore: 0.25,
  effectiveness: 0.2,
  compliance: 0.15,
  lessonsGenerated: 0.15,
  patternDetection: 0.1,
  skillAssessment: 0.15,
} as const;

/** Lesson ranking weights. */
export const LESSON_RANK_WEIGHTS = {
  confidence: 0.4,
  verificationScore: 0.35,
  severity: 0.25,
} as const;

/** Pattern detection minimum frequency. */
export const PATTERN_MIN_FREQUENCY = 2;

/** Skill score baseline. */
export const SKILL_BASELINE = 70;

/** Maximum summary lines. */
export const MAX_FEEDBACK_SUMMARY_LINES = 6;

/** SOP confidence thresholds. */
export const SOP_CONFIDENCE_THRESHOLDS = {
  high: 0.8,
  medium: 0.6,
} as const;

/** Knowledge retirement threshold (failure rate). */
export const KNOWLEDGE_RETIREMENT_THRESHOLD = 0.4;

/** Default recommended lesson interval. */
export const DEFAULT_LESSON_INTERVAL = "Quarterly review";
