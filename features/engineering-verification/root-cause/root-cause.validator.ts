import { generateId } from "@/lib/core/utils/id";
import type { MonitoringReport } from "@/features/engineering-monitoring/types/monitoring.types";
import { ROOT_CAUSE_CONFIDENCE_THRESHOLD } from "@/features/engineering-verification/constants/verification-config";
import type {
  RootCauseValidation,
  RootCauseValidationStatus,
  VerificationEvidence,
  VerificationTemplate,
} from "@/features/engineering-verification/types/verification.types";

/** Derives root cause hypothesis from monitoring data. */
function deriveRootCause(
  template: VerificationTemplate,
  report: MonitoringReport,
  evidence: VerificationEvidence[]
): string {
  if (report.bottleneckAnalysis.detected && template.category === "execution") {
    const primary = report.bottleneckAnalysis.primaryBottleneck;
    return primary
      ? `Execution bottleneck at ${primary}`
      : "Unresolved execution bottleneck";
  }

  if (report.slaMetrics.breachedCount > 0 && template.category === "sla") {
    const breached = report.slaMetrics.slaTargets.find((t) => t.status === "BREACHED");
    return breached
      ? `SLA breach in ${breached.queueBucket} queue (${breached.actualAverageHours}h vs ${breached.targetHours}h target)`
      : "SLA compliance failure";
  }

  if (report.runtimeHealth.failed > 0 && template.category === "safety") {
    return `${report.runtimeHealth.failed} failed execution(s) indicate safety process gap`;
  }

  const criticalAlerts = evidence.filter((e) => e.severity === "CRITICAL");
  if (criticalAlerts.length > 0) {
    return `Critical alert evidence: ${criticalAlerts[0].description}`;
  }

  if (report.delayAnalysis.totalDelayed > 0) {
    return `Execution delays averaging ${report.delayAnalysis.averageDelayHours}h`;
  }

  return "Insufficient monitoring data to determine root cause";
}

/** Computes validation confidence from evidence. */
function computeConfidence(evidence: VerificationEvidence[]): number {
  if (evidence.length === 0) return 0;

  const weighted = evidence.reduce((sum, e) => {
    const weight =
      e.severity === "CRITICAL" ? 1.0 : e.severity === "WARNING" ? 0.7 : 0.4;
    return sum + weight;
  }, 0);

  return Math.min(1, weighted / evidence.length);
}

/** Resolves validation status from confidence. */
function resolveValidationStatus(confidence: number): RootCauseValidationStatus {
  if (confidence >= ROOT_CAUSE_CONFIDENCE_THRESHOLD) return "VALIDATED";
  if (confidence >= 0.3) return "INCONCLUSIVE";
  return "REJECTED";
}

/** Validates root cause for a verification. */
export function validateRootCause(
  verificationId: string,
  verificationCode: string,
  template: VerificationTemplate,
  report: MonitoringReport,
  evidence: VerificationEvidence[]
): RootCauseValidation {
  const rootCause = deriveRootCause(template, report, evidence);
  const confidence = computeConfidence(evidence);
  const status = resolveValidationStatus(confidence);
  const now = new Date().toISOString();

  return {
    id: generateId(),
    verificationId,
    verificationCode,
    rootCause,
    status,
    evidence: evidence.map((e) => e.description),
    validatedAt: status === "VALIDATED" ? now : undefined,
    rejectionReason:
      status === "REJECTED"
        ? "Insufficient evidence to validate root cause hypothesis"
        : undefined,
  };
}

/** Validates root causes for all verifications. */
export function validateAllRootCauses(
  pairs: {
    verificationId: string;
    verificationCode: string;
    template: VerificationTemplate;
    evidence: VerificationEvidence[];
  }[],
  report: MonitoringReport
): RootCauseValidation[] {
  return pairs.map((pair) =>
    validateRootCause(
      pair.verificationId,
      pair.verificationCode,
      pair.template,
      report,
      pair.evidence
    )
  );
}

export const rootCauseValidator = {
  validate: validateRootCause,
  validateAll: validateAllRootCauses,
};
