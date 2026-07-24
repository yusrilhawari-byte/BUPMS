import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { analyzeRuntime } from "@/features/engineering-monitoring/analyzers/runtime.analyzer";
import { analyzeQueue } from "@/features/engineering-monitoring/analyzers/queue.analyzer";
import { generateAlertsFromReport } from "@/features/engineering-monitoring/alerts/monitoring-alert.engine";
import { detectBottlenecks } from "@/features/engineering-monitoring/bottleneck/bottleneck.detector";
import { analyzeDelays } from "@/features/engineering-monitoring/delay/delay.analyzer";
import { analyzeExecutionHealth } from "@/features/engineering-monitoring/health/execution-health.engine";
import { monitoringRegistry } from "@/features/engineering-monitoring/registry/monitoring-registry";
import { analyzeSla } from "@/features/engineering-monitoring/sla/sla.engine";
import type { MonitoringSnapshot } from "@/features/engineering-monitoring/types/monitoring.types";
import { analyzeUtilization } from "@/features/engineering-monitoring/utilization/utilization.analyzer";

/** Builds a monitoring snapshot from execution runtime report. */
export function buildMonitoringSnapshot(
  report: ExecutionRuntimeReport
): MonitoringSnapshot {
  const templates = monitoringRegistry.list();

  const runtimeHealth = analyzeExecutionHealth(report);
  const executionMetrics = analyzeRuntime(report);
  const queueMetrics = analyzeQueue(report);
  const slaMetrics = analyzeSla(report, templates);
  const bottleneckAnalysis = detectBottlenecks(report);
  const delayAnalysis = analyzeDelays(report);
  const utilizationMetrics = analyzeUtilization(report);

  const alerts = generateAlertsFromReport(report, {
    health: runtimeHealth,
    executionMetrics,
    sla: slaMetrics,
    bottlenecks: bottleneckAnalysis,
    delays: delayAnalysis,
    utilization: utilizationMetrics,
  }, templates);

  return {
    runtimeHealth,
    executionMetrics,
    queueMetrics,
    slaMetrics,
    bottleneckAnalysis,
    delayAnalysis,
    utilizationMetrics,
    alerts,
  };
}

export const monitoringBuilder = {
  build: buildMonitoringSnapshot,
};
