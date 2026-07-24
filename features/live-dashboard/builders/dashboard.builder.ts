import { buildExecutionSummary, buildWidgets } from "@/features/live-dashboard/builders/widget.builder";
import { buildTimeline } from "@/features/live-dashboard/builders/timeline.builder";
import { collectDashboardData } from "@/features/live-dashboard/collectors/dashboard-data.collector";
import type { BuildDashboardInput, LiveDashboardReport } from "@/features/live-dashboard/types";
import { nowIso } from "@/features/live-dashboard/utils";
import { generateId } from "@/lib/core/utils/id";

export function buildLiveDashboardReport(input: BuildDashboardInput = {}): LiveDashboardReport {
  const data = collectDashboardData();
  const analysis = data.analysisReport;
  const dashboardId = generateId("dashboard");
  const timestamp = nowIso();

  return {
    id: dashboardId,
    dashboardId,
    timestamp,
    plantHealth: analysis?.plantHealth ?? null,
    overallStatus: analysis?.overallStatus ?? "unknown",
    widgets: buildWidgets(data),
    timeline: buildTimeline(data),
    recommendations: analysis?.topRecommendations ?? [],
    alarms: analysis?.activeAlarms ?? [],
    warnings: analysis?.warnings ?? [],
    currentShift: data.latestExecution?.context.shiftLabel ?? data.latestShiftReport?.shiftLabel ?? null,
    currentOperator:
      data.latestExecution?.context.operatorName ?? data.latestShiftReport?.operator ?? null,
    currentRoute: data.latestExecution?.context.routeId ?? data.latestShiftReport?.routeId ?? null,
    currentCheckpoint: data.latestExecution?.context.checkpointId ?? null,
    executionSummary: buildExecutionSummary(data),
    latestShiftReport: data.latestShiftReport,
    latestApproval: data.latestApproval,
    systemValidation: data.latestValidation,
    analysisReport: analysis,
    latestExecution: data.latestExecution,
    metadata: {
      refreshSource: input.refreshSource ?? "build",
      executionCount: data.executionCount,
      pipelineVersion: data.latestExecution?.pipelineVersion ?? analysis?.pipelineVersion ?? null,
    },
  };
}
