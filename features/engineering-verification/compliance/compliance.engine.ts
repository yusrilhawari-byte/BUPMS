import type { MonitoringReport } from "@/features/engineering-monitoring/types/monitoring.types";
import { COMPLIANCE_THRESHOLDS } from "@/features/engineering-verification/constants/verification-config";
import type {
  ComplianceAssessment,
  ComplianceFinding,
  ComplianceStatus,
  EngineeringVerification,
  VerificationTemplate,
} from "@/features/engineering-verification/types/verification.types";
import { normalizeScore, roundTo } from "@/features/engineering-verification/shared/validation.helper";

/** Evaluates a single compliance criterion against monitoring report. */
function evaluateCriterion(
  criterion: VerificationTemplate["complianceCriteria"][0],
  report: MonitoringReport
): { met: boolean; actual: number; finding: string } {
  let actual = 0;

  switch (criterion.metric) {
    case "completionRate":
      actual = report.executionMetrics.completionRate;
      break;
    case "failureRate":
      actual = 1 - report.executionMetrics.failureRate;
      break;
    case "slaCompliance":
      actual = report.slaMetrics.overallCompliance;
      break;
    case "healthyPercentage":
      actual = report.runtimeHealth.healthyPercentage / 100;
      break;
    case "assignmentAcceptanceRate":
      actual = report.executionMetrics.assignmentAcceptanceRate;
      break;
    case "utilization":
      actual = report.utilizationMetrics.overallUtilization;
      break;
    default:
      actual = 0;
  }

  const met = actual >= criterion.threshold;
  return {
    met,
    actual,
    finding: met
      ? `${criterion.criterion}: met (${Math.round(actual * 100)}% >= ${Math.round(criterion.threshold * 100)}%)`
      : `${criterion.criterion}: not met (${Math.round(actual * 100)}% < ${Math.round(criterion.threshold * 100)}%)`,
  };
}

/** Resolves compliance status from rate. */
function resolveComplianceStatus(rate: number): ComplianceStatus {
  if (rate >= COMPLIANCE_THRESHOLDS.compliant) return "COMPLIANT";
  if (rate >= COMPLIANCE_THRESHOLDS.partial) return "PARTIAL";
  return "NON_COMPLIANT";
}

/** Assesses compliance for a single verification. */
export function assessVerificationCompliance(
  template: VerificationTemplate,
  report: MonitoringReport
): { status: ComplianceStatus; findings: ComplianceFinding[] } {
  if (template.complianceCriteria.length === 0) {
    return { status: "NOT_APPLICABLE", findings: [] };
  }

  const findings: ComplianceFinding[] = template.complianceCriteria.map((criterion) => {
    const result = evaluateCriterion(criterion, report);
    return {
      verificationCode: template.code,
      status: result.met ? "COMPLIANT" : "NON_COMPLIANT",
      criterion: criterion.criterion,
      finding: result.finding,
    };
  });

  const metCount = findings.filter((f) => f.status === "COMPLIANT").length;
  const rate = metCount / findings.length;

  return {
    status: resolveComplianceStatus(rate),
    findings,
  };
}

/** Builds full compliance assessment from verifications and report. */
export function assessCompliance(
  verifications: EngineeringVerification[],
  templates: VerificationTemplate[],
  report: MonitoringReport
): ComplianceAssessment {
  const allFindings: ComplianceFinding[] = [];
  let compliantCount = 0;
  let partialCount = 0;
  let nonCompliantCount = 0;

  for (const verification of verifications) {
    const template = templates.find((t) => t.code === verification.code);
    if (!template) continue;

    const { status, findings } = assessVerificationCompliance(template, report);
    allFindings.push(...findings);

    if (status === "COMPLIANT") compliantCount++;
    else if (status === "PARTIAL") partialCount++;
    else if (status === "NON_COMPLIANT") nonCompliantCount++;
  }

  const total = verifications.length || 1;
  const complianceRate = roundTo((compliantCount + partialCount * 0.5) / total);

  return {
    overallStatus: resolveComplianceStatus(complianceRate),
    compliantCount,
    partialCount,
    nonCompliantCount,
    complianceRate,
    findings: allFindings,
  };
}

export const complianceEngine = {
  assess: assessCompliance,
  assessVerification: assessVerificationCompliance,
};
