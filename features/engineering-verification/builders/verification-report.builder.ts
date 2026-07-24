import type { MonitoringReport } from "@/features/engineering-monitoring/types/monitoring.types";
import { MAX_VERIFICATION_SUMMARY_LINES } from "@/features/engineering-verification/constants/verification-config";
import { assessCompliance } from "@/features/engineering-verification/compliance/compliance.engine";
import { analyzeEffectiveness } from "@/features/engineering-verification/effectiveness/effectiveness.engine";
import { buildAllEvidence } from "@/features/engineering-verification/evidence/evidence.engine";
import { buildAllImprovements } from "@/features/engineering-verification/improvement/improvement.engine";
import { buildReopenPlans } from "@/features/engineering-verification/reopen/reopen.engine";
import { validateAllRootCauses } from "@/features/engineering-verification/root-cause/root-cause.validator";
import {
  buildVerificationsFromMonitoring,
  rankVerifications,
} from "@/features/engineering-verification/builders/verification.builder";
import { verificationRegistry } from "@/features/engineering-verification/registry/verification-registry";
import type {
  VerificationReport,
  VerificationStatus,
} from "@/features/engineering-verification/types/verification.types";
import { roundTo } from "@/features/engineering-verification/shared/validation.helper";

/** Resolves overall verification status from verifications. */
function resolveOverallStatus(
  verifications: { status: VerificationStatus; score: number }[]
): VerificationStatus {
  if (verifications.length === 0) return "PENDING";

  const failed = verifications.filter(
    (v) => v.status === "FAILED" || v.status === "REOPENED"
  ).length;
  const verified = verifications.filter((v) => v.status === "VERIFIED").length;

  if (failed > verifications.length * 0.3) return "FAILED";
  if (verified > verifications.length * 0.7) return "VERIFIED";
  if (verified > 0) return "IN_PROGRESS";
  return "PENDING";
}

function buildSummary(
  verifications: { status: VerificationStatus; score: number; title: string }[],
  overallScore: number,
  overallStatus: VerificationStatus,
  alertCount: number
): string[] {
  const summary: string[] = [];

  if (verifications.length === 0) {
    summary.push("No verifications generated — insufficient monitoring data.");
    return summary;
  }

  summary.push(
    `${verifications.length} verification(s) generated — overall score: ${overallScore}, status: ${overallStatus}.`
  );

  const verified = verifications.filter((v) => v.status === "VERIFIED");
  if (verified.length > 0) {
    summary.push(`Verified: ${verified.map((v) => v.title).join(", ")}`);
  }

  const failed = verifications.filter(
    (v) => v.status === "FAILED" || v.status === "REOPENED"
  );
  if (failed.length > 0) {
    summary.push(`Failed/reopened: ${failed.length} verification(s) require action.`);
  }

  summary.push(`Based on ${alertCount} monitoring alert(s).`);

  return summary.slice(0, MAX_VERIFICATION_SUMMARY_LINES);
}

/** Builds a full VerificationReport from monitoring report. */
export function buildVerificationReport(report: MonitoringReport): VerificationReport {
  const templates = verificationRegistry.list();
  const verifications = rankVerifications(buildVerificationsFromMonitoring(report, templates));

  const pairs = verifications.map((v) => {
    const template = templates.find((t) => t.code === v.code)!;
    return {
      verificationId: v.id,
      verificationCode: v.code,
      template,
    };
  });

  const evidence = buildAllEvidence(pairs, report);
  const improvements = buildAllImprovements(pairs, report);

  const evidenceByVerification = new Map<string, typeof evidence>();
  for (const e of evidence) {
    const existing = evidenceByVerification.get(e.verificationId) ?? [];
    existing.push(e);
    evidenceByVerification.set(e.verificationId, existing);
  }

  const rootCausePairs = pairs.map((p) => ({
    ...p,
    evidence: evidenceByVerification.get(p.verificationId) ?? [],
  }));

  const rootCauses = validateAllRootCauses(rootCausePairs, report);
  const reopenPlans = buildReopenPlans(verifications, templates, rootCauses);
  const effectiveness = analyzeEffectiveness(report, verifications);
  const compliance = assessCompliance(verifications, templates, report);

  const overallScore = roundTo(
    verifications.reduce((s, v) => s + v.score, 0) / Math.max(verifications.length, 1)
  );
  const overallStatus = resolveOverallStatus(verifications);

  return {
    verifications,
    evidence,
    improvements,
    effectiveness,
    compliance,
    rootCauses,
    reopenPlans,
    overallScore,
    overallStatus,
    summary: buildSummary(verifications, overallScore, overallStatus, report.alerts.length),
    timestamp: new Date().toISOString(),
    metadata: {
      totalVerifications: verifications.length,
      verifiedCount: verifications.filter((v) => v.status === "VERIFIED").length,
      failedCount: verifications.filter((v) => v.status === "FAILED").length,
      reopenedCount: verifications.filter((v) => v.status === "REOPENED").length,
      evidenceCount: evidence.length,
      improvementCount: improvements.length,
      rootCauseValidated: rootCauses.filter((r) => r.status === "VALIDATED").length,
      reopenPlanCount: reopenPlans.length,
      complianceRate: compliance.complianceRate,
      effectivenessScore: effectiveness.overallEffectiveness,
      sourceReportTimestamp: report.timestamp,
    },
  };
}

export const verificationReportBuilder = {
  build: buildVerificationReport,
};
