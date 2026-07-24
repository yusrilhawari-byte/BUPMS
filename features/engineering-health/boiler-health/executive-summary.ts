/**
 * Executive summary builder — concise narrative for Operations Manager.
 */

import type {
  BoilerHealthStatus,
  DisciplineScoreEntry,
  ExecutiveSummary,
  RiskAssessment,
} from "./types";

export function buildExecutiveSummary(
  boilerName: string,
  overallScore: number,
  healthStatus: BoilerHealthStatus,
  disciplineScores: DisciplineScoreEntry[],
  topFindings: string[],
  highestRisk: RiskAssessment,
  businessSummary: string
): ExecutiveSummary {
  const lowestDiscipline = [...disciplineScores].sort((a, b) => a.score - b.score)[0];
  const primaryDegradation =
    topFindings[0] ??
    (lowestDiscipline
      ? `${lowestDiscipline.title} at ${lowestDiscipline.score}/100`
      : "No significant degradation detected");

  const currentCondition = `${boilerName} health index ${overallScore}/100 (${healthStatus}). Engineering assessment based on ${disciplineScores.length} active discipline(s).`;

  const mainOperationalRisk = `${highestRisk.category} risk (${highestRisk.level}): ${highestRisk.summary}`;

  const recommendedFocus =
    lowestDiscipline
      ? `Prioritize ${lowestDiscipline.title} — score ${lowestDiscipline.score}/100.`
      : "Continue routine monitoring and preventive maintenance.";

  const businessImplication = businessSummary;

  const narrative = [
    `Current boiler condition: ${currentCondition}`,
    `Primary degradation: ${primaryDegradation}.`,
    `Main operational risk: ${mainOperationalRisk}`,
    `Recommended engineering focus: ${recommendedFocus}`,
    `Business implication: ${businessImplication}`,
  ].join(" ");

  return {
    currentCondition,
    primaryDegradation,
    mainOperationalRisk,
    recommendedFocus,
    businessImplication,
    narrative,
  };
}
