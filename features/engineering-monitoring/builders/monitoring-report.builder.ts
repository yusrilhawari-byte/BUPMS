import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import {
  MAX_MONITORING_SUMMARY_LINES,
  MONITORING_QUEUE_LABELS,
} from "@/features/engineering-monitoring/constants/monitoring-config";
import { buildMonitoringSnapshot } from "@/features/engineering-monitoring/builders/monitoring.builder";
import type {
  MonitoringReport,
  MonitoringSnapshot,
} from "@/features/engineering-monitoring/types/monitoring.types";

function buildSummary(snapshot: MonitoringSnapshot): string[] {
  const summary: string[] = [];
  const { runtimeHealth, executionMetrics, queueMetrics, slaMetrics, alerts } = snapshot;

  if (runtimeHealth.totalInstances === 0) {
    summary.push("No runtime instances — no monitoring data available.");
    return summary;
  }

  summary.push(
    `Monitoring ${runtimeHealth.totalInstances} runtime instance(s) — health: ${runtimeHealth.status}.`
  );

  const criticalAlerts = alerts.filter((a) => a.severity === "CRITICAL");
  if (criticalAlerts.length > 0) {
    summary.push(`Critical alerts: ${criticalAlerts.map((a) => a.title).join(", ")}`);
  }

  summary.push(
    `Execution: ${Math.round(executionMetrics.completionRate * 100)}% complete, ${Math.round(executionMetrics.failureRate * 100)}% failed.`
  );

  summary.push(
    `SLA compliance: ${Math.round(slaMetrics.overallCompliance * 100)}% (${slaMetrics.metCount} met, ${slaMetrics.breachedCount} breached).`
  );

  if (snapshot.bottleneckAnalysis.detected) {
    summary.push(
      `Bottlenecks detected: ${snapshot.bottleneckAnalysis.bottlenecks.length} (impact score: ${snapshot.bottleneckAnalysis.impactScore}).`
    );
  }

  const bucketSummary = Object.entries(queueMetrics.bucketBreakdown)
    .filter(([, c]) => c > 0)
    .map(([b, c]) => `${MONITORING_QUEUE_LABELS[b as keyof typeof MONITORING_QUEUE_LABELS]}: ${c}`)
    .join(", ");
  if (bucketSummary) {
    summary.push(`Queue: ${bucketSummary}`);
  }

  return summary.slice(0, MAX_MONITORING_SUMMARY_LINES);
}

/** Builds a full MonitoringReport from execution runtime report. */
export function buildMonitoringReport(
  report: ExecutionRuntimeReport
): MonitoringReport {
  const snapshot = buildMonitoringSnapshot(report);

  return {
    runtimeHealth: snapshot.runtimeHealth,
    executionMetrics: snapshot.executionMetrics,
    queueMetrics: snapshot.queueMetrics,
    slaMetrics: snapshot.slaMetrics,
    bottleneckAnalysis: snapshot.bottleneckAnalysis,
    delayAnalysis: snapshot.delayAnalysis,
    utilizationMetrics: snapshot.utilizationMetrics,
    alerts: snapshot.alerts,
    summary: buildSummary(snapshot),
    timestamp: new Date().toISOString(),
    metadata: {
      totalInstances: snapshot.runtimeHealth.totalInstances,
      totalAlerts: snapshot.alerts.length,
      criticalAlertCount: snapshot.alerts.filter((a) => a.severity === "CRITICAL").length,
      warningAlertCount: snapshot.alerts.filter((a) => a.severity === "WARNING").length,
      bottleneckCount: snapshot.bottleneckAnalysis.bottlenecks.length,
      delayedCount: snapshot.delayAnalysis.totalDelayed,
      slaCompliance: snapshot.slaMetrics.overallCompliance,
      utilization: snapshot.utilizationMetrics.overallUtilization,
      sourceReportTimestamp: report.timestamp,
    },
  };
}

export const monitoringReportBuilder = {
  build: buildMonitoringReport,
};
