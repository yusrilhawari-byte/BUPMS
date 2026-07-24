import type { Timestamp } from "@/lib/core/types/common";
import type { VerificationCategory } from "@/features/engineering-verification/types/verification.types";

/** Feedback template category. */
export type FeedbackCategory =
  | "LESSON"
  | "PATTERN"
  | "SKILL"
  | "SOP"
  | "KNOWLEDGE"
  | "LEARNING";

/** Organizational maturity level. */
export type MaturityLevel =
  | "Initial"
  | "Managed"
  | "Defined"
  | "Quantitatively Managed"
  | "Optimizing";

/** Pattern trend direction. */
export type PatternTrend = "INCREASING" | "STABLE" | "DECREASING";

/** Engineering lesson learned output. */
export type LessonLearned = {
  id: string;
  code: string;
  title: string;
  description: string;
  confidence: number;
  engineeringCategory: string;
  recommendedInterval: string;
  affectedEquipment: string[];
  sourceVerificationCode: string;
  rankScore?: number;
};

/** Recurring engineering pattern. */
export type RecurringPattern = {
  id: string;
  code: string;
  pattern: string;
  frequency: number;
  confidence: number;
  trend: PatternTrend;
  affectedEquipment: string[];
};

/** Skill assessment output. */
export type SkillAssessment = {
  id: string;
  code: string;
  operatorScore: number;
  supervisorScore: number;
  engineeringQualityScore: number;
  firstTimeSuccessRate: number;
  repeatRate: number;
  trainingRecommendation: string;
};

/** SOP evolution recommendation. */
export type SopRecommendation = {
  id: string;
  code: string;
  currentSop: string;
  recommendedSop: string;
  reason: string;
  confidence: number;
  priority: "HIGH" | "MEDIUM" | "LOW";
};

/** Knowledge feedback output. */
export type KnowledgeFeedback = {
  id: string;
  code: string;
  knowledgeEffectiveness: number;
  knowledgeUsageCount: number;
  successRate: number;
  failureRate: number;
  confidenceAdjustment: number;
  suggestedRevision: string;
  retirementRecommendation: boolean;
};

/** Improvement suggestion from feedback analysis. */
export type ImprovementSuggestion = {
  id: string;
  title: string;
  description: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
  category: FeedbackCategory;
  sourceVerificationCode?: string;
};

/** Learning score with maturity assessment. */
export type LearningScoreResult = {
  score: number;
  maturityLevel: MaturityLevel;
  factors: { factor: string; contribution: number }[];
};

/** Feedback report output. */
export type FeedbackReport = {
  lessonsLearned: LessonLearned[];
  recurringPatterns: RecurringPattern[];
  skillAssessments: SkillAssessment[];
  sopRecommendations: SopRecommendation[];
  knowledgeFeedback: KnowledgeFeedback[];
  improvementSuggestions: ImprovementSuggestion[];
  learningScore: LearningScoreResult;
  maturityLevel: MaturityLevel;
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Feedback template in registry. */
export type FeedbackTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: FeedbackCategory;
  verificationCategories: VerificationCategory[];
  triggerConditions: string[];
  baseConfidence: number;
  engineeringCategory: string;
  affectedEquipment: string[];
  recommendedInterval: string;
  tags: string[];
};

/** Feedback snapshot for builder. */
export type FeedbackSnapshot = {
  lessonsLearned: LessonLearned[];
  recurringPatterns: RecurringPattern[];
  skillAssessments: SkillAssessment[];
  sopRecommendations: SopRecommendation[];
  knowledgeFeedback: KnowledgeFeedback[];
  improvementSuggestions: ImprovementSuggestion[];
  learningScore: LearningScoreResult;
};
