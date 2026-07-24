import type { DashboardCollectedData } from "@/features/live-dashboard/collectors/dashboard-data.collector";
import type { DashboardTimelineEntry } from "@/features/live-dashboard/types";
import { generateId } from "@/lib/core/utils/id";

export function buildTimeline(data: DashboardCollectedData): DashboardTimelineEntry[] {
  const entries: DashboardTimelineEntry[] = [];

  if (data.latestExecution) {
    const exec = data.latestExecution;
    entries.push({
      id: generateId("timeline"),
      type: "execution",
      label: "Engineering Execution",
      timestamp: exec.completedAt ?? exec.updatedAt,
      status:
        exec.status === "completed" || exec.status === "completed-with-warning"
          ? "green"
          : exec.status === "failed"
            ? "red"
            : "yellow",
      detail: `${exec.status} · ${exec.context.equipmentName}`,
    });

    entries.push({
      id: generateId("timeline"),
      type: "snapshot",
      label: "Snapshot Committed",
      timestamp: exec.context.timestamp,
      status: "green",
      detail: exec.snapshotId,
    });
  }

  if (data.analysisReport) {
    entries.push({
      id: generateId("timeline"),
      type: "analysis",
      label: "Operator Analysis",
      timestamp: data.analysisReport.lastUpdated,
      status: data.analysisReport.executionSuccess ? "green" : "yellow",
      detail: `Health: ${data.analysisReport.plantHealth.label}`,
    });
  }

  if (data.latestShiftReport) {
    const report = data.latestShiftReport;
    entries.push({
      id: generateId("timeline"),
      type: "shift-report",
      label: "Shift Report Generated",
      timestamp: report.completedAt,
      status: "green",
      detail: `${report.shiftLabel} · ${report.operator}`,
    });
  }

  if (data.latestApproval) {
    const approval = data.latestApproval;
    entries.push({
      id: generateId("timeline"),
      type: "approval",
      label: "Approval Updated",
      timestamp: approval.updatedAt,
      status:
        approval.approvalStatus === "approved" || approval.approvalStatus === "approved-with-notes"
          ? "green"
          : approval.approvalStatus === "needs-revision"
            ? "orange"
            : "yellow",
      detail: approval.approvalStatus.replace(/-/g, " "),
    });
  }

  if (data.latestValidation) {
    const validation = data.latestValidation;
    entries.push({
      id: generateId("timeline"),
      type: "validation",
      label: "System Validation",
      timestamp: validation.timestamp,
      status: validation.overallStatus === "PRODUCTION READY" ? "green" : "yellow",
      detail: `${validation.overallScore}% · ${validation.overallStatus}`,
    });
  }

  if (data.latestExecution) {
    entries.push({
      id: generateId("timeline"),
      type: "observation",
      label: "Observations Collected",
      timestamp: data.latestExecution.context.timestamp,
      status: "green",
      detail: data.latestExecution.context.checkpointId ?? "Checkpoint",
    });
  }

  return entries.sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}
