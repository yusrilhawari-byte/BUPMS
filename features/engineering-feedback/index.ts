// Types
export type {
  FeedbackCategory,
  MaturityLevel,
  PatternTrend,
  LessonLearned,
  RecurringPattern,
  SkillAssessment,
  SopRecommendation,
  KnowledgeFeedback,
  ImprovementSuggestion,
  LearningScoreResult,
  FeedbackReport,
  FeedbackTemplate,
  FeedbackSnapshot,
} from "@/features/engineering-feedback/types";

// Constants
export {
  MATURITY_THRESHOLDS,
  LEARNING_SCORE_WEIGHTS,
  LESSON_RANK_WEIGHTS,
  PATTERN_MIN_FREQUENCY,
  SKILL_BASELINE,
  MAX_FEEDBACK_SUMMARY_LINES,
  SOP_CONFIDENCE_THRESHOLDS,
  KNOWLEDGE_RETIREMENT_THRESHOLD,
  DEFAULT_LESSON_INTERVAL,
} from "@/features/engineering-feedback/constants";

// Shared
export {
  validateVerificationReportInput,
  clamp,
  roundTo,
  createValidator,
  type ValidationResult,
} from "@/features/engineering-feedback/shared";

// Lesson
export {
  generateLesson,
  generateLessons,
  rankLessons,
  lessonEngine,
} from "@/features/engineering-feedback/lesson";

// Pattern
export {
  detectPattern,
  detectPatterns,
  patternEngine,
} from "@/features/engineering-feedback/pattern";

// Skills
export {
  assessSkills,
  assessAllSkills,
  skillEngine,
} from "@/features/engineering-feedback/skills";

// SOP
export {
  evolveSop,
  evolveAllSops,
  sopEvolutionEngine,
} from "@/features/engineering-feedback/sop";

// Knowledge
export {
  generateKnowledgeFeedback,
  generateAllKnowledgeFeedback,
  knowledgeFeedbackEngine,
} from "@/features/engineering-feedback/knowledge";

// Learning Score
export {
  resolveMaturityLevel,
  calculateLearningScore,
  calculateLearningScoreFromTemplates,
  learningScoreEngine,
} from "@/features/engineering-feedback/learning";

// Builders
export {
  buildFeedbackSnapshot,
  feedbackBuilder,
  buildFeedbackReport,
  feedbackReportBuilder,
} from "@/features/engineering-feedback/builders";

// Registry
export {
  FeedbackRegistry,
  feedbackRegistry,
  SEED_FEEDBACK_TEMPLATES,
} from "@/features/engineering-feedback/registry";

// Services
export {
  FeedbackService,
  feedbackService,
  buildFeedbackReportFromVerification,
} from "@/features/engineering-feedback/services";
