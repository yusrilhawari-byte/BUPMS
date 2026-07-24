import { generateId } from "@/lib/core/utils/id";
import type { MonitoringReport } from "@/features/engineering-monitoring/types/monitoring.types";
import type {
  EvidenceType,
  VerificationEvidence,
  VerificationTemplate,
} from "@/features/engineering-verification/types/verification.types";

/** Collects health evidence from monitoring report. */
function collectHealthEvidence(
  report: MonitoringReport,
  verificationId: string,
  verificationCode: string
): VerificationEvidence[] {
  const health = report.runtimeHealth;
  const now = new Date().toISOString();

  return [
    {
      id: generateId(),
      verificationId,
      verificationCode,
      type: "HEALTH" as EvidenceType,
      source: "runtimeHealth",
      description: `Runtime health status: ${health.status}`,
      value: `${health.healthyPercentage}% healthy`,
      timestamp: now,
    },
    {
      id: generateId(),
      verificationId,
      verificationCode,
      type: "METRIC" as EvidenceType,
      source: "runtimeHealth.totalInstances",
      description: "Total runtime instances monitored",
      value: String(health.totalInstances),
      timestamp: now,
    },
  ];
}

/** Collects alert evidence matching template categories. */
function collectAlertEvidence(
  report: MonitoringReport,
  verificationId: string,
  verificationCode: string,
  template: VerificationTemplate
): VerificationEvidence[] {
  const now = new Date().toISOString();

  return report.alerts
    .filter((a) => template.alertCategories.includes(a.category))
    .map((alert) => ({
      id: generateId(),
      verificationId,
      verificationCode,
      type: "ALERT" as EvidenceType,
      source: alert.code,
      description: alert.message,
      value: alert.severity,
      severity: alert.severity,
      timestamp: now,
    }));
}

/** Collects bottleneck and delay evidence. */
function collectOperationalEvidence(
  report: MonitoringReport,
  verificationId: string,
  verificationCode: string,
  template: VerificationTemplate
): VerificationEvidence[] {
  const evidence: VerificationEvidence[] = [];
  const now = new Date().toISOString();

  if (template.category === "execution" || template.alertCategories.includes("BOTTLENECK")) {
    for (const bottleneck of report.bottleneckAnalysis.bottlenecks.slice(0, 3)) {
      evidence.push({
        id: generateId(),
        verificationId,
        verificationCode,
        type: "BOTTLENECK",
        source: bottleneck.automationCode,
        description: bottleneck.description,
        value: bottleneck.type,
        severity: bottleneck.severity,
        timestamp: now,
      });
    }
  }

  if (template.category === "sla" || template.alertCategories.includes("DELAY")) {
    for (const delay of report.delayAnalysis.delays.slice(0, 3)) {
      evidence.push({
        id: generateId(),
        verificationId,
        verificationCode,
        type: "DELAY",
        source: delay.automationCode,
        description: delay.reason,
        value: `${delay.estimatedDelayHours}h`,
        timestamp: now,
      });
    }
  }

  if (template.category === "sla" || template.alertCategories.includes("SLA")) {
    for (const target of report.slaMetrics.slaTargets) {
      evidence.push({
        id: generateId(),
        verificationId,
        verificationCode,
        type: "SLA",
        source: target.queueBucket,
        description: `SLA ${target.status} — target ${target.targetHours}h, actual ${target.actualAverageHours}h`,
        value: String(Math.round(target.compliance * 100)),
        timestamp: now,
      });
    }
  }

  return evidence;
}

/** Builds evidence for a single verification from template and report. */
export function buildEvidence(
  verificationId: string,
  verificationCode: string,
  template: VerificationTemplate,
  report: MonitoringReport
): VerificationEvidence[] {
  return [
    ...collectHealthEvidence(report, verificationId, verificationCode),
    ...collectAlertEvidence(report, verificationId, verificationCode, template),
    ...collectOperationalEvidence(report, verificationId, verificationCode, template),
  ];
}

/** Builds evidence for all verifications. */
export function buildAllEvidence(
  pairs: {
    verificationId: string;
    verificationCode: string;
    template: VerificationTemplate;
  }[],
  report: MonitoringReport
): VerificationEvidence[] {
  return pairs.flatMap((pair) =>
    buildEvidence(pair.verificationId, pair.verificationCode, pair.template, report)
  );
}

export const evidenceEngine = {
  build: buildEvidence,
  buildAll: buildAllEvidence,
};
