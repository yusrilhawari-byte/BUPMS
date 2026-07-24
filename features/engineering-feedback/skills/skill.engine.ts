import { generateId } from "@/lib/core/utils/id";
import type { VerificationReport } from "@/features/engineering-verification/types/verification.types";
import { SKILL_BASELINE } from "@/features/engineering-feedback/constants/feedback-config";
import type {
  FeedbackTemplate,
  SkillAssessment,
} from "@/features/engineering-feedback/types/feedback.types";
import { clamp, roundTo } from "@/features/engineering-feedback/shared/validation.helper";

/** Derives training recommendation from scores. */
function deriveTrainingRecommendation(
  operatorScore: number,
  supervisorScore: number,
  repeatRate: number
): string {
  if (operatorScore < 60) return "Operator refresher training required";
  if (supervisorScore < 60) return "Supervisor oversight training recommended";
  if (repeatRate > 0.3) return "Root cause analysis training for repeat work reduction";
  if (operatorScore >= 80 && supervisorScore >= 80) return "Maintain current training program";
  return "Targeted skill development for identified gaps";
}

/** Assesses skills from template and verification report. */
export function assessSkills(
  template: FeedbackTemplate,
  report: VerificationReport
): SkillAssessment {
  const effectiveness = report.effectiveness;
  const compliance = report.compliance;

  const verifiedCount = report.verifications.filter((v) => v.status === "VERIFIED").length;
  const totalCount = report.verifications.length || 1;
  const firstTimeSuccessRate = roundTo(verifiedCount / totalCount);

  const repeatCount = report.verifications.filter((v) => v.reopenRequired).length;
  const repeatRate = roundTo(repeatCount / totalCount);

  const operatorScore = clamp(
    Math.round(
      SKILL_BASELINE * 0.4 +
        effectiveness.completionEffectiveness * 0.3 +
        effectiveness.alertResolutionRate * 0.3
    ),
    0,
    100
  );

  const supervisorScore = clamp(
    Math.round(
      SKILL_BASELINE * 0.4 +
        compliance.complianceRate * 100 * 0.3 +
        effectiveness.slaEffectiveness * 0.3
    ),
    0,
    100
  );

  const engineeringQualityScore = clamp(
    Math.round(
      report.overallScore * 0.5 +
        effectiveness.overallEffectiveness * 0.5
    ),
    0,
    100
  );

  return {
    id: generateId(),
    code: template.code,
    operatorScore,
    supervisorScore,
    engineeringQualityScore,
    firstTimeSuccessRate,
    repeatRate,
    trainingRecommendation: deriveTrainingRecommendation(
      operatorScore,
      supervisorScore,
      repeatRate
    ),
  };
}

/** Assesses skills for all skill templates. */
export function assessAllSkills(
  report: VerificationReport,
  templates: FeedbackTemplate[]
): SkillAssessment[] {
  return templates
    .filter((t) => t.category === "SKILL")
    .map((template) => assessSkills(template, report));
}

export const skillEngine = {
  assess: assessSkills,
  assessAll: assessAllSkills,
};
