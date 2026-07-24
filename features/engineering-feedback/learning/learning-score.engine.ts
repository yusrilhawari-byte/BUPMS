import type { VerificationReport } from "@/features/engineering-verification/types/verification.types";
import {
  LEARNING_SCORE_WEIGHTS,
  MATURITY_THRESHOLDS,
} from "@/features/engineering-feedback/constants/feedback-config";
import type {
  FeedbackTemplate,
  LearningScoreResult,
  LessonLearned,
  MaturityLevel,
  RecurringPattern,
  SkillAssessment,
} from "@/features/engineering-feedback/types/feedback.types";
import { clamp, roundTo } from "@/features/engineering-feedback/shared/validation.helper";

/** Resolves maturity level from learning score. */
export function resolveMaturityLevel(score: number): MaturityLevel {
  for (const entry of MATURITY_THRESHOLDS) {
    if (score >= entry.min) return entry.level;
  }
  return "Initial";
}

/** Calculates organizational learning score. */
export function calculateLearningScore(
  report: VerificationReport,
  lessons: LessonLearned[],
  patterns: RecurringPattern[],
  skills: SkillAssessment[]
): LearningScoreResult {
  const factors: { factor: string; contribution: number }[] = [];

  const verificationContribution = roundTo(
    report.overallScore * LEARNING_SCORE_WEIGHTS.verificationScore
  );
  factors.push({ factor: "Verification Score", contribution: verificationContribution });

  const effectivenessContribution = roundTo(
    report.effectiveness.overallEffectiveness * LEARNING_SCORE_WEIGHTS.effectiveness
  );
  factors.push({ factor: "Effectiveness", contribution: effectivenessContribution });

  const complianceContribution = roundTo(
    report.compliance.complianceRate * 100 * LEARNING_SCORE_WEIGHTS.compliance
  );
  factors.push({ factor: "Compliance", contribution: complianceContribution });

  const lessonContribution = roundTo(
    Math.min(lessons.length * 5, 100) * LEARNING_SCORE_WEIGHTS.lessonsGenerated
  );
  factors.push({ factor: "Lessons Generated", contribution: lessonContribution });

  const patternContribution = roundTo(
    Math.min(patterns.length * 10, 100) * LEARNING_SCORE_WEIGHTS.patternDetection
  );
  factors.push({ factor: "Pattern Detection", contribution: patternContribution });

  const avgSkillScore =
    skills.length > 0
      ? skills.reduce(
          (s, sk) => s + sk.engineeringQualityScore,
          0
        ) / skills.length
      : 50;
  const skillContribution = roundTo(
    avgSkillScore * LEARNING_SCORE_WEIGHTS.skillAssessment
  );
  factors.push({ factor: "Skill Assessment", contribution: skillContribution });

  const score = clamp(
    Math.round(factors.reduce((s, f) => s + f.contribution, 0)),
    0,
    100
  );

  return {
    score,
    maturityLevel: resolveMaturityLevel(score),
    factors,
  };
}

/** Calculates learning score from learning templates context. */
export function calculateLearningScoreFromTemplates(
  report: VerificationReport,
  templates: FeedbackTemplate[],
  lessons: LessonLearned[],
  patterns: RecurringPattern[],
  skills: SkillAssessment[]
): LearningScoreResult {
  const learningTemplates = templates.filter((t) => t.category === "LEARNING");
  const baseScore = calculateLearningScore(report, lessons, patterns, skills);

  if (learningTemplates.length === 0) return baseScore;

  const templateBonus = Math.min(learningTemplates.length * 2, 10);
  const adjustedScore = clamp(baseScore.score + templateBonus, 0, 100);

  return {
    score: adjustedScore,
    maturityLevel: resolveMaturityLevel(adjustedScore),
    factors: [
      ...baseScore.factors,
      { factor: "Learning Templates", contribution: templateBonus },
    ],
  };
}

export const learningScoreEngine = {
  calculate: calculateLearningScore,
  calculateFromTemplates: calculateLearningScoreFromTemplates,
  resolveMaturity: resolveMaturityLevel,
};
