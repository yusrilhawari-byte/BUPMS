import { WIDGET_IDS } from "@/features/live-dashboard/constants";
import type { DashboardCollectedData } from "@/features/live-dashboard/collectors/dashboard-data.collector";
import type {
  DashboardExecutionSummary,
  DashboardWidget,
} from "@/features/live-dashboard/types";
import {
  formatDuration,
  formatPercent,
  mapHealthLevel,
  mapOperationalStatus,
  nowIso,
} from "@/features/live-dashboard/utils";
import type { OperatorAnalysisReport } from "@/features/operator-analysis/types";
import type { OperatorStatusCard } from "@/features/operator-analysis/types";

function findStatusCard(
  report: OperatorAnalysisReport | null,
  domain: OperatorStatusCard["domain"]
): OperatorStatusCard | null {
  if (!report) return null;
  return report.statusCards.find((c) => c.domain === domain) ?? null;
}

function widget(
  widgetId: string,
  title: string,
  value: string,
  status: DashboardWidget["status"],
  icon: string,
  priority: number
): DashboardWidget {
  return { widgetId, title, value, status, icon, priority, lastUpdated: nowIso() };
}

export function buildExecutionSummary(
  data: DashboardCollectedData
): DashboardExecutionSummary | null {
  const execution = data.latestExecution;
  const analysis = data.analysisReport;
  if (!execution) return null;

  const journal = execution.journal;
  const totalStages = journal.stageRuns.length || 21;
  const successStages = journal.stageRuns.filter((s) => s.status === "completed").length;
  const pipelineSuccess = totalStages > 0 ? (successStages / totalStages) * 100 : 0;

  return {
    executionId: execution.id,
    status: execution.status,
    durationMs: journal.durationMs,
    pipelineSuccess,
    confidence: analysis?.confidenceScore ?? 0,
    completedAt: execution.completedAt,
  };
}

export function buildWidgets(data: DashboardCollectedData): DashboardWidget[] {
  const analysis = data.analysisReport;
  const execution = data.latestExecution;
  const summary = buildExecutionSummary(data);
  const timestamp = nowIso();

  const boiler = findStatusCard(analysis, "boiler");
  const steam = findStatusCard(analysis, "steam") ?? analysis?.steamPressureStatus ?? null;
  const fuel = findStatusCard(analysis, "fuel") ?? analysis?.fuelConsumptionStatus ?? null;
  const combustion = findStatusCard(analysis, "combustion") ?? analysis?.combustionStatus ?? null;
  const water = findStatusCard(analysis, "water") ?? analysis?.waterTreatmentStatus ?? null;
  const safety = findStatusCard(analysis, "safety");

  const widgets: DashboardWidget[] = [
    widget(
      WIDGET_IDS.plantHealth,
      "Plant Health",
      analysis ? `${Math.round(analysis.plantHealth.score)} — ${analysis.plantHealth.label}` : "No data",
      analysis ? mapHealthLevel(analysis.plantHealth.level) : "gray",
      "heart-pulse",
      1
    ),
    widget(
      WIDGET_IDS.overallStatus,
      "Overall Status",
      analysis ? analysis.overallStatus : "Unknown",
      analysis ? mapOperationalStatus(analysis.overallStatus) : "gray",
      "activity",
      2
    ),
    widget(
      WIDGET_IDS.boilerStatus,
      "Boiler Status",
      boiler?.headline ?? analysis?.equipmentStatus ?? "—",
      boiler ? mapHealthLevel(boiler.level) : "gray",
      "flame",
      3
    ),
    widget(
      WIDGET_IDS.steamStatus,
      "Steam Status",
      steam?.headline ?? analysis?.steamProduction ?? "—",
      steam ? mapHealthLevel(steam.level) : "gray",
      "gauge",
      4
    ),
    widget(
      WIDGET_IDS.fuelStatus,
      "Fuel Status",
      fuel?.headline ?? "—",
      fuel ? mapHealthLevel(fuel.level) : "gray",
      "fuel",
      5
    ),
    widget(
      WIDGET_IDS.combustionStatus,
      "Combustion Status",
      combustion?.headline ?? "—",
      combustion ? mapHealthLevel(combustion.level) : "gray",
      "wind",
      6
    ),
    widget(
      WIDGET_IDS.waterTreatmentStatus,
      "Water Treatment Status",
      water?.headline ?? "—",
      water ? mapHealthLevel(water.level) : "gray",
      "droplets",
      7
    ),
    widget(
      WIDGET_IDS.safetyStatus,
      "Safety Status",
      safety?.headline ?? (analysis?.activeAlarms.length ? `${analysis.activeAlarms.length} alarms` : "Normal"),
      safety ? mapHealthLevel(safety.level) : analysis?.activeAlarms.length ? "red" : "green",
      "shield",
      8
    ),
    widget(
      WIDGET_IDS.currentShift,
      "Current Shift",
      execution?.context.shiftLabel ?? data.latestShiftReport?.shiftLabel ?? "—",
      execution ? "green" : "gray",
      "clock",
      9
    ),
    widget(
      WIDGET_IDS.currentOperator,
      "Current Operator",
      execution?.context.operatorName ?? data.latestShiftReport?.operator ?? "—",
      execution ? "green" : "gray",
      "user",
      10
    ),
    widget(
      WIDGET_IDS.executionStatus,
      "Execution Status",
      execution?.status ?? "No execution",
      execution?.status === "completed"
        ? "green"
        : execution?.status === "running"
          ? "yellow"
          : execution?.status === "failed"
            ? "red"
            : "gray",
      "play-circle",
      11
    ),
    widget(
      WIDGET_IDS.executionDuration,
      "Execution Duration",
      summary ? formatDuration(summary.durationMs) : "—",
      summary ? "green" : "gray",
      "timer",
      12
    ),
    widget(
      WIDGET_IDS.pipelineSuccess,
      "Pipeline Success",
      summary ? formatPercent(summary.pipelineSuccess) : "—",
      summary && summary.pipelineSuccess >= 80 ? "green" : summary ? "yellow" : "gray",
      "workflow",
      13
    ),
    widget(
      WIDGET_IDS.confidence,
      "Confidence",
      analysis ? formatPercent(analysis.confidenceScore * 100) : "—",
      analysis && analysis.confidenceScore >= 0.7 ? "green" : analysis ? "yellow" : "gray",
      "target",
      14
    ),
    widget(
      WIDGET_IDS.topRecommendations,
      "Top Recommendations",
      analysis ? String(analysis.topRecommendations.length) : "0",
      analysis && analysis.topRecommendations.length > 0 ? "yellow" : "green",
      "lightbulb",
      15
    ),
    widget(
      WIDGET_IDS.criticalAlarms,
      "Critical Alarms",
      analysis
        ? String(analysis.activeAlarms.filter((a) => a.severity === "critical").length)
        : "0",
      analysis?.activeAlarms.some((a) => a.severity === "critical") ? "red" : "green",
      "alert-triangle",
      16
    ),
    widget(
      WIDGET_IDS.warnings,
      "Warnings",
      analysis ? String(analysis.warnings.length) : "0",
      analysis && analysis.warnings.length > 0 ? "orange" : "green",
      "alert-circle",
      17
    ),
    widget(
      WIDGET_IDS.currentRoute,
      "Current Route",
      execution?.context.routeId ?? data.latestShiftReport?.routeId ?? "—",
      execution?.context.routeId ? "green" : "gray",
      "map",
      18
    ),
    widget(
      WIDGET_IDS.currentCheckpoint,
      "Current Checkpoint",
      execution?.context.checkpointId ?? "—",
      execution?.context.checkpointId ? "green" : "gray",
      "map-pin",
      19
    ),
    widget(
      WIDGET_IDS.latestShiftReport,
      "Latest Shift Report",
      data.latestShiftReport
        ? `${data.latestShiftReport.plantName} — ${data.latestShiftReport.shiftLabel}`
        : "None",
      data.latestShiftReport ? "green" : "gray",
      "file-text",
      20
    ),
    widget(
      WIDGET_IDS.latestApprovalStatus,
      "Latest Approval Status",
      data.latestApproval?.approvalStatus.replace(/-/g, " ") ?? "None",
      data.latestApproval?.approvalStatus === "approved" ||
        data.latestApproval?.approvalStatus === "approved-with-notes"
        ? "green"
        : data.latestApproval?.approvalStatus === "needs-revision"
          ? "orange"
          : data.latestApproval
            ? "yellow"
            : "gray",
      "shield-check",
      21
    ),
    widget(
      WIDGET_IDS.systemValidationStatus,
      "System Validation Status",
      data.latestValidation?.overallStatus ?? "Not run",
      data.latestValidation?.overallStatus === "PRODUCTION READY"
        ? "green"
        : data.latestValidation?.overallStatus === "READY"
          ? "green"
          : data.latestValidation?.overallStatus === "PARTIALLY READY"
            ? "yellow"
            : data.latestValidation
              ? "orange"
              : "gray",
      "check-circle",
      22
    ),
  ];

  return widgets.map((w) => ({ ...w, lastUpdated: timestamp }));
}
