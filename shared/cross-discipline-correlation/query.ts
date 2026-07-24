/**
 * Cross Discipline Correlation query API.
 */

import { runCrossDisciplineCorrelation } from "./engine";
import type {
  CrossDisciplineCorrelationFinding,
  CrossDisciplineCorrelationInput,
  CrossDisciplineCorrelationResult,
  CrossDisciplineExecutiveRecommendation,
  CrossDisciplineId,
  CrossDisciplinePriority,
} from "./types";

export function findRootCause(
  result: CrossDisciplineCorrelationResult
): CrossDisciplineCorrelationFinding[] {
  return result.rootCauseCandidates.length > 0
    ? result.rootCauseCandidates
    : result.findings.slice(0, 3);
}

export function findBusinessCriticalIssues(
  result: CrossDisciplineCorrelationResult
): CrossDisciplineCorrelationFinding[] {
  return result.findings.filter(
    (f) =>
      f.businessImpact.severityLabel === "Critical" ||
      f.businessImpact.severityLabel === "High" ||
      f.priority === "immediate"
  );
}

export function findEvidence(
  result: CrossDisciplineCorrelationResult,
  ruleId?: string
): CrossDisciplineCorrelationFinding[] {
  if (ruleId) {
    const finding = result.findings.find((f) => f.ruleId === ruleId);
    return finding ? [finding] : [];
  }
  return result.findings;
}

export function findSupportingDisciplines(
  result: CrossDisciplineCorrelationResult,
  ruleId?: string
): CrossDisciplineId[] {
  const findings = ruleId
    ? result.findings.filter((f) => f.ruleId === ruleId)
    : result.findings;
  return [
    ...new Set(findings.flatMap((f) => f.supportingDisciplines)),
  ] as CrossDisciplineId[];
}

export function findSupportingKPIs(
  result: CrossDisciplineCorrelationResult,
  ruleId?: string
): string[] {
  const findings = ruleId
    ? result.findings.filter((f) => f.ruleId === ruleId)
    : result.findings;
  return [...new Set(findings.flatMap((f) => f.supportingKpis))];
}

export function findEngineeringPriority(
  result: CrossDisciplineCorrelationResult
): CrossDisciplinePriority {
  return result.executiveRecommendation.priority;
}

export function runAndFindRootCause(
  input: CrossDisciplineCorrelationInput
): {
  result: CrossDisciplineCorrelationResult;
  rootCauses: CrossDisciplineCorrelationFinding[];
  executiveRecommendation: CrossDisciplineExecutiveRecommendation;
} {
  const result = runCrossDisciplineCorrelation(input);
  return {
    result,
    rootCauses: findRootCause(result),
    executiveRecommendation: result.executiveRecommendation,
  };
}
