import { generateId } from "@/lib/core/utils/id";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import type {
  KnowledgeVersion,
  ReinjectionTemplate,
} from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { incrementVersion } from "@/features/engineering-knowledge-reinjection/shared/validation.helper";

/** Creates a knowledge version from template and feedback. */
export function createKnowledgeVersion(
  template: ReinjectionTemplate,
  report: FeedbackReport,
  knowledgeCode: string,
  currentVersion: string = "v1.0"
): KnowledgeVersion | null {
  const hasSopChanges = report.sopRecommendations.some(
    (s) => s.priority === "HIGH" || s.priority === "MEDIUM"
  );
  const hasKnowledgeRevisions = report.knowledgeFeedback.some(
    (kf) => kf.suggestedRevision && !kf.retirementRecommendation
  );
  const hasLessons = report.lessonsLearned.length > 0;

  if (!hasSopChanges && !hasKnowledgeRevisions && !hasLessons) return null;

  const revisionReasons: string[] = [];
  if (hasLessons) {
    revisionReasons.push(`${report.lessonsLearned.length} lesson(s) learned`);
  }
  if (hasSopChanges) {
    revisionReasons.push(`${report.sopRecommendations.length} SOP revision(s)`);
  }
  if (hasKnowledgeRevisions) {
    revisionReasons.push("Knowledge feedback revisions");
  }

  return {
    id: generateId(),
    knowledgeCode,
    previousVersion: currentVersion,
    currentVersion: incrementVersion(currentVersion),
    revisionReason: revisionReasons.join("; "),
    revisedAt: new Date().toISOString(),
    revisedBy: "KnowledgeReinjectionEngine",
  };
}

/** Creates versions for all versioning templates. */
export function createAllKnowledgeVersions(
  report: FeedbackReport,
  templates: ReinjectionTemplate[]
): KnowledgeVersion[] {
  return templates
    .filter((t) => t.category === "VERSIONING")
    .map((template) =>
      createKnowledgeVersion(template, report, template.code)
    )
    .filter((v): v is KnowledgeVersion => v !== null);
}

export const knowledgeVersionEngine = {
  create: createKnowledgeVersion,
  createAll: createAllKnowledgeVersions,
};
