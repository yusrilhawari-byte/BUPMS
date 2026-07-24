import { generateId } from "@/lib/core/utils/id";
import type { MonitoringReport } from "@/features/engineering-monitoring/types/monitoring.types";
import type {
  VerificationImprovement,
  VerificationTemplate,
} from "@/features/engineering-verification/types/verification.types";

/** Generates improvements from monitoring alerts. */
function improvementsFromAlerts(
  report: MonitoringReport,
  verificationId: string,
  verificationCode: string,
  template: VerificationTemplate
): VerificationImprovement[] {
  return report.alerts
    .filter(
      (a) =>
        template.alertCategories.includes(a.category) &&
        a.severity !== "INFO" &&
        a.recommendation
    )
    .map((alert) => ({
      id: generateId(),
      verificationId,
      verificationCode,
      title: `Address: ${alert.title}`,
      description: alert.recommendation ?? alert.message,
      priority: alert.severity === "CRITICAL" ? "HIGH" as const : "MEDIUM" as const,
      estimatedImpact: `Resolves ${alert.category} alert`,
      category: alert.category,
    }));
}

/** Generates improvements from bottleneck analysis. */
function improvementsFromBottlenecks(
  report: MonitoringReport,
  verificationId: string,
  verificationCode: string
): VerificationImprovement[] {
  if (!report.bottleneckAnalysis.detected) return [];

  return report.bottleneckAnalysis.bottlenecks
    .filter((b) => b.severity !== "INFO")
    .map((bottleneck) => ({
      id: generateId(),
      verificationId,
      verificationCode,
      title: `Resolve ${bottleneck.type} bottleneck`,
      description: bottleneck.description,
      priority: bottleneck.severity === "CRITICAL" ? "HIGH" as const : "MEDIUM" as const,
      estimatedImpact: `Unblock ${bottleneck.blockedCount} dependent execution(s)`,
      category: "BOTTLENECK" as const,
    }));
}

/** Generates improvements from SLA breaches. */
function improvementsFromSla(
  report: MonitoringReport,
  verificationId: string,
  verificationCode: string
): VerificationImprovement[] {
  return report.slaMetrics.slaTargets
    .filter((t) => t.status === "BREACHED" || t.status === "AT_RISK")
    .map((target) => ({
      id: generateId(),
      verificationId,
      verificationCode,
      title: `Improve ${target.queueBucket} SLA compliance`,
      description: `Current compliance ${Math.round(target.compliance * 100)}% — target ${target.targetHours}h`,
      priority: target.status === "BREACHED" ? "HIGH" as const : "MEDIUM" as const,
      estimatedImpact: `Restore SLA for ${target.queueBucket} queue`,
      category: "SLA" as const,
    }));
}

/** Builds improvement recommendations for a verification. */
export function buildImprovements(
  verificationId: string,
  verificationCode: string,
  template: VerificationTemplate,
  report: MonitoringReport
): VerificationImprovement[] {
  const improvements = [
    ...improvementsFromAlerts(report, verificationId, verificationCode, template),
    ...improvementsFromBottlenecks(report, verificationId, verificationCode),
    ...improvementsFromSla(report, verificationId, verificationCode),
  ];

  const seen = new Set<string>();
  return improvements.filter((imp) => {
    const key = imp.title;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Builds improvements for all verifications. */
export function buildAllImprovements(
  pairs: {
    verificationId: string;
    verificationCode: string;
    template: VerificationTemplate;
  }[],
  report: MonitoringReport
): VerificationImprovement[] {
  return pairs.flatMap((pair) =>
    buildImprovements(pair.verificationId, pair.verificationCode, pair.template, report)
  );
}

export const improvementEngine = {
  build: buildImprovements,
  buildAll: buildAllImprovements,
};
