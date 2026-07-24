import { generateId } from "@/lib/core/utils/id";
import type { MonitoringReport } from "@/features/engineering-monitoring/types/monitoring.types";
import {
  SCORE_TO_STATUS,
  SEVERITY_SCORE,
} from "@/features/engineering-verification/constants/verification-config";
import { assessVerificationCompliance } from "@/features/engineering-verification/compliance/compliance.engine";
import { buildEvidence } from "@/features/engineering-verification/evidence/evidence.engine";
import { buildImprovements } from "@/features/engineering-verification/improvement/improvement.engine";
import { verificationRegistry } from "@/features/engineering-verification/registry/verification-registry";
import type {
  EngineeringVerification,
  VerificationStatus,
  VerificationTemplate,
} from "@/features/engineering-verification/types/verification.types";
import { clamp, normalizeScore } from "@/features/engineering-verification/shared/validation.helper";

/** Resolves verification status from score. */
function resolveStatus(score: number): VerificationStatus {
  for (const entry of SCORE_TO_STATUS) {
    if (score >= entry.min) return entry.status;
  }
  return "PENDING";
}

/** Computes verification score from template, evidence, and compliance. */
function computeScore(
  template: VerificationTemplate,
  report: MonitoringReport,
  evidenceCount: number,
  complianceMet: boolean
): number {
  let score = template.baseScore;

  const criticalEvidence = report.alerts.filter(
    (a) =>
      template.alertCategories.includes(a.category) && a.severity === "CRITICAL"
  ).length;
  score -= criticalEvidence * 10;

  const warningEvidence = report.alerts.filter(
    (a) =>
      template.alertCategories.includes(a.category) && a.severity === "WARNING"
  ).length;
  score -= warningEvidence * 5;

  if (complianceMet) score += 10;
  if (evidenceCount > 3) score += 5;

  if (template.category === "sla") {
    score = Math.round(score * 0.5 + normalizeScore(report.slaMetrics.overallCompliance) * 0.5);
  }

  if (template.category === "execution") {
    score = Math.round(
      score * 0.5 + normalizeScore(report.executionMetrics.completionRate) * 0.5
    );
  }

  return clamp(Math.round(score), 0, 100);
}

/** Builds a single verification from template and monitoring report. */
export function buildVerificationFromTemplate(
  template: VerificationTemplate,
  report: MonitoringReport
): EngineeringVerification {
  const verificationId = generateId();
  const evidence = buildEvidence(verificationId, template.code, template, report);
  const improvements = buildImprovements(verificationId, template.code, template, report);
  const { status: complianceStatus } = assessVerificationCompliance(template, report);
  const complianceMet = complianceStatus === "COMPLIANT";

  const score = computeScore(template, report, evidence.length, complianceMet);
  const status = resolveStatus(score);
  const reopenRequired =
    status === "FAILED" || (template.reopenOnFailure && score < 50);

  return {
    id: verificationId,
    code: template.code,
    title: template.title,
    category: template.category,
    status,
    score,
    evidenceIds: evidence.map((e) => e.id),
    improvementIds: improvements.map((i) => i.id),
    complianceStatus,
    reopenRequired,
    metadata: {
      evidenceCount: evidence.length,
      improvementCount: improvements.length,
      templateId: template.id,
    },
  };
}

/** Builds verifications from monitoring report using registry. */
export function buildVerificationsFromMonitoring(
  report: MonitoringReport,
  templates?: VerificationTemplate[]
): EngineeringVerification[] {
  const registry = templates ?? verificationRegistry.list();
  const activeCategories = new Set(report.alerts.map((a) => a.category));

  const applicable = registry.filter((t) =>
    t.alertCategories.some((c) => activeCategories.has(c)) ||
    t.category === "compliance" ||
    t.category === "effectiveness" ||
    report.runtimeHealth.totalInstances > 0
  );

  const toProcess = applicable.length > 0 ? applicable : registry.slice(0, 10);

  return toProcess.map((template) => buildVerificationFromTemplate(template, report));
}

/** Computes rank score for a verification. */
export function computeRankScore(verification: EngineeringVerification): number {
  const severityBonus =
    verification.complianceStatus === "NON_COMPLIANT" ? SEVERITY_SCORE.CRITICAL : 0;
  const reopenPenalty = verification.reopenRequired ? 10 : 0;

  return clamp(
    verification.score * 0.6 + severityBonus * 0.3 - reopenPenalty,
    0,
    100
  );
}

/** Ranks verifications by rank score descending. */
export function rankVerifications(
  verifications: EngineeringVerification[]
): EngineeringVerification[] {
  return [...verifications]
    .map((v) => ({ ...v, rankScore: computeRankScore(v) }))
    .sort((a, b) => (b.rankScore ?? 0) - (a.rankScore ?? 0));
}

export const verificationBuilder = {
  build: buildVerificationFromTemplate,
  buildFromMonitoring: buildVerificationsFromMonitoring,
  rank: rankVerifications,
  computeRankScore,
};
