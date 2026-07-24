import { generateId } from "@/lib/core/utils/id";
import type { VerificationReport } from "@/features/engineering-verification/types/verification.types";
import { DEFAULT_LESSON_INTERVAL } from "@/features/engineering-feedback/constants/feedback-config";
import type {
  FeedbackTemplate,
  LessonLearned,
} from "@/features/engineering-feedback/types/feedback.types";
import { clamp, roundTo } from "@/features/engineering-feedback/shared/validation.helper";

/** Computes lesson confidence from verification data. */
function computeLessonConfidence(
  template: FeedbackTemplate,
  verificationScore: number,
  status: string
): number {
  let confidence = template.baseConfidence;
  if (status === "VERIFIED") confidence += 10;
  if (verificationScore >= 80) confidence += 5;
  if (verificationScore < 50) confidence -= 15;
  return clamp(Math.round(confidence), 0, 100);
}

/** Generates lesson description from verification context. */
function buildLessonDescription(
  template: FeedbackTemplate,
  verificationTitle: string,
  rootCause?: string
): string {
  const base = `Lesson from ${verificationTitle}: apply ${template.engineeringCategory} best practices`;
  if (rootCause) return `${base}. Root cause: ${rootCause}`;
  return `${base}. Review interval: ${template.recommendedInterval}.`;
}

/** Generates a single lesson from template and verification. */
export function generateLesson(
  template: FeedbackTemplate,
  verificationCode: string,
  verificationTitle: string,
  verificationScore: number,
  verificationStatus: string,
  rootCause?: string
): LessonLearned {
  return {
    id: generateId(),
    code: template.code,
    title: template.title,
    description: buildLessonDescription(template, verificationTitle, rootCause),
    confidence: computeLessonConfidence(template, verificationScore, verificationStatus),
    engineeringCategory: template.engineeringCategory,
    recommendedInterval: template.recommendedInterval || DEFAULT_LESSON_INTERVAL,
    affectedEquipment: template.affectedEquipment,
    sourceVerificationCode: verificationCode,
  };
}

/** Generates lessons from verification report using registry templates. */
export function generateLessons(
  report: VerificationReport,
  templates: FeedbackTemplate[]
): LessonLearned[] {
  const lessonTemplates = templates.filter((t) => t.category === "LESSON");
  const lessons: LessonLearned[] = [];

  for (const verification of report.verifications) {
    const applicable = lessonTemplates.filter((t) =>
      t.verificationCategories.includes(verification.category)
    );

    for (const template of applicable) {
      const rootCause = report.rootCauses.find(
        (r) => r.verificationId === verification.id
      )?.rootCause;

      lessons.push(
        generateLesson(
          template,
          verification.code,
          verification.title,
          verification.score,
          verification.status,
          rootCause
        )
      );
    }
  }

  const seen = new Set<string>();
  return lessons.filter((l) => {
    const key = `${l.code}-${l.sourceVerificationCode}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Ranks lessons by confidence and verification score. */
export function rankLessons(lessons: LessonLearned[]): LessonLearned[] {
  return [...lessons]
    .map((lesson) => ({
      ...lesson,
      rankScore: roundTo(lesson.confidence * 0.6 + (lesson.confidence > 70 ? 20 : 0)),
    }))
    .sort((a, b) => (b.rankScore ?? 0) - (a.rankScore ?? 0));
}

export const lessonEngine = {
  generate: generateLesson,
  generateAll: generateLessons,
  rank: rankLessons,
};
