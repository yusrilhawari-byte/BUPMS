import { generateId } from "@/lib/core/utils/id";
import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { DEFAULT_ALERT_THRESHOLDS } from "@/features/engineering-monitoring/constants/monitoring-config";
import type {
  AlertCategory,
  AlertSeverity,
  AlertThresholds,
  BottleneckAnalysis,
  DelayAnalysis,
  ExecutionMetrics,
  MonitoringAlert,
  MonitoringTemplate,
  RuntimeHealthMetrics,
  SlaMetrics,
  UtilizationMetrics,
} from "@/features/engineering-monitoring/types/monitoring.types";

/** Creates a monitoring alert. */
function createAlert(
  code: string,
  title: string,
  message: string,
  severity: AlertSeverity,
  category: AlertCategory,
  recommendation?: string,
  sourceAutomationCode?: string,
  sourceInstanceId?: string
): MonitoringAlert {
  return {
    id: generateId(),
    code,
    title,
    message,
    severity,
    category,
    sourceAutomationCode,
    sourceInstanceId,
    timestamp: new Date().toISOString(),
    recommendation,
  };
}

/** Generates health-based alerts. */
function healthAlerts(health: RuntimeHealthMetrics): MonitoringAlert[] {
  const alerts: MonitoringAlert[] = [];

  if (health.status === "CRITICAL") {
    alerts.push(
      createAlert(
        "MON-HEALTH-CRITICAL",
        "Critical Runtime Health",
        `Runtime health is CRITICAL — ${health.failed} failed, ${health.blocked} blocked`,
        "CRITICAL",
        "HEALTH",
        "Review failed instances and resolve blocking dependencies immediately"
      )
    );
  } else if (health.status === "DEGRADED") {
    alerts.push(
      createAlert(
        "MON-HEALTH-DEGRADED",
        "Degraded Runtime Health",
        `Runtime health degraded — ${health.healthyPercentage}% healthy`,
        "WARNING",
        "HEALTH",
        "Monitor execution queue and address pending issues"
      )
    );
  }

  for (const issue of health.issues) {
    alerts.push(
      createAlert(
        "MON-HEALTH-ISSUE",
        "Health Issue Detected",
        issue,
        "WARNING",
        "HEALTH"
      )
    );
  }

  return alerts;
}

/** Generates SLA-based alerts. */
function slaAlerts(sla: SlaMetrics): MonitoringAlert[] {
  const alerts: MonitoringAlert[] = [];

  for (const target of sla.slaTargets) {
    if (target.status === "BREACHED") {
      alerts.push(
        createAlert(
          "MON-SLA-BREACH",
          `SLA Breached: ${target.queueBucket}`,
          `Average wait ${target.actualAverageHours}h exceeds target ${target.targetHours}h`,
          "CRITICAL",
          "SLA",
          `Expedite ${target.queueBucket} queue items`,
          undefined,
          undefined
        )
      );
    } else if (target.status === "AT_RISK") {
      alerts.push(
        createAlert(
          "MON-SLA-AT-RISK",
          `SLA At Risk: ${target.queueBucket}`,
          `Compliance at ${Math.round(target.compliance * 100)}% for ${target.queueBucket} queue`,
          "WARNING",
          "SLA",
          `Review ${target.queueBucket} queue backlog`
        )
      );
    }
  }

  return alerts;
}

/** Generates bottleneck alerts. */
function bottleneckAlerts(analysis: BottleneckAnalysis): MonitoringAlert[] {
  return analysis.bottlenecks
    .filter((b) => b.severity !== "INFO")
    .map((b) =>
      createAlert(
        `MON-BOTTLENECK-${b.type}`,
        `Bottleneck: ${b.type}`,
        b.description,
        b.severity,
        "BOTTLENECK",
        `Resolve ${b.type.toLowerCase()} bottleneck for ${b.automationCode}`,
        b.automationCode,
        b.runtimeInstanceId
      )
    );
}

/** Generates delay alerts. */
function delayAlerts(analysis: DelayAnalysis): MonitoringAlert[] {
  return analysis.delays.slice(0, 5).map((d) =>
    createAlert(
      "MON-DELAY",
      `Execution Delay: ${d.automationCode}`,
      `${d.estimatedDelayHours}h delay — ${d.reason}`,
      d.estimatedDelayHours > DEFAULT_ALERT_THRESHOLDS.delayHours * 2 ? "CRITICAL" : "WARNING",
      "DELAY",
      "Re-prioritize or reassign delayed execution",
      d.automationCode,
      d.runtimeInstanceId
    )
  );
}

/** Generates utilization alerts. */
function utilizationAlerts(
  metrics: UtilizationMetrics,
  thresholds: AlertThresholds = DEFAULT_ALERT_THRESHOLDS
): MonitoringAlert[] {
  const alerts: MonitoringAlert[] = [];

  if (metrics.overallUtilization < thresholds.utilizationMin) {
    alerts.push(
      createAlert(
        "MON-UTIL-LOW",
        "Low Utilization",
        `Overall utilization at ${Math.round(metrics.overallUtilization * 100)}%`,
        "INFO",
        "UTILIZATION",
        "Consider consolidating queue items or deferring low-priority work"
      )
    );
  }

  if (metrics.queueUtilization > 0.8) {
    alerts.push(
      createAlert(
        "MON-QUEUE-HIGH",
        "High Queue Utilization",
        `Queue utilization at ${Math.round(metrics.queueUtilization * 100)}%`,
        "WARNING",
        "QUEUE",
        "Add capacity or expedite queued items"
      )
    );
  }

  return alerts;
}

/** Generates execution failure alerts. */
function executionAlerts(metrics: ExecutionMetrics): MonitoringAlert[] {
  const alerts: MonitoringAlert[] = [];

  if (metrics.failureRate >= DEFAULT_ALERT_THRESHOLDS.failureRate) {
    alerts.push(
      createAlert(
        "MON-FAILURE-RATE",
        "High Failure Rate",
        `Failure rate at ${Math.round(metrics.failureRate * 100)}% (${metrics.failedCount} failed)`,
        metrics.failureRate >= 0.25 ? "CRITICAL" : "WARNING",
        "HEALTH",
        "Investigate failed executions and retry policies"
      )
    );
  }

  if (metrics.syncConflictCount > 0) {
    alerts.push(
      createAlert(
        "MON-SYNC-CONFLICT",
        "Synchronization Conflicts",
        `${metrics.syncConflictCount} instance(s) with sync conflicts`,
        "WARNING",
        "HEALTH",
        "Resolve synchronization conflicts before proceeding"
      )
    );
  }

  return alerts;
}

/** Generates all monitoring alerts from analysis snapshot. */
export function generateAlerts(
  health: RuntimeHealthMetrics,
  executionMetrics: ExecutionMetrics,
  sla: SlaMetrics,
  bottlenecks: BottleneckAnalysis,
  delays: DelayAnalysis,
  utilization: UtilizationMetrics,
  templates?: MonitoringTemplate[]
): MonitoringAlert[] {
  const thresholds = templates?.[0]?.alertThresholds ?? DEFAULT_ALERT_THRESHOLDS;

  return [
    ...healthAlerts(health),
    ...executionAlerts(executionMetrics),
    ...slaAlerts(sla),
    ...bottleneckAlerts(bottlenecks),
    ...delayAlerts(delays),
    ...utilizationAlerts(utilization, thresholds),
  ].sort((a, b) => {
    const severityOrder: Record<AlertSeverity, number> = {
      CRITICAL: 0,
      WARNING: 1,
      INFO: 2,
    };
    return severityOrder[a.severity] - severityOrder[b.severity];
  });
}

/** Generates alerts directly from runtime report (convenience). */
export function generateAlertsFromReport(
  report: ExecutionRuntimeReport,
  snapshot: {
    health: RuntimeHealthMetrics;
    executionMetrics: ExecutionMetrics;
    sla: SlaMetrics;
    bottlenecks: BottleneckAnalysis;
    delays: DelayAnalysis;
    utilization: UtilizationMetrics;
  },
  templates?: MonitoringTemplate[]
): MonitoringAlert[] {
  return generateAlerts(
    snapshot.health,
    snapshot.executionMetrics,
    snapshot.sla,
    snapshot.bottlenecks,
    snapshot.delays,
    snapshot.utilization,
    templates
  );
}

export const monitoringAlertEngine = {
  generate: generateAlerts,
  generateFromReport: generateAlertsFromReport,
};
