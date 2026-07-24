import type { ExecutiveCollectedData, ExecutiveTimelineEntry } from "@/features/executive-dashboard/types";
import { generateId } from "@/lib/core/utils/id";
import { scoreToStatus } from "@/features/executive-dashboard/utils";

export function buildExecutiveTimeline(data: ExecutiveCollectedData): ExecutiveTimelineEntry[] {
  const entries: ExecutiveTimelineEntry[] = [];
  const live = data.liveDashboard;

  if (live.latestExecution) {
    entries.push({
      id: generateId("etl"),
      type: "execution",
      label: "Latest Execution",
      timestamp: live.latestExecution.completedAt ?? live.latestExecution.updatedAt,
      status: live.latestExecution.status === "completed" ? "green" : "yellow",
      detail: live.latestExecution.context.equipmentName,
    });
  }

  if (live.latestShiftReport) {
    entries.push({
      id: generateId("etl"),
      type: "shift-report",
      label: "Latest Shift Report",
      timestamp: live.latestShiftReport.completedAt,
      status: "green",
      detail: `${live.latestShiftReport.shiftLabel} · ${live.latestShiftReport.operator}`,
    });
  }

  if (data.latestApproval) {
    entries.push({
      id: generateId("etl"),
      type: "approval",
      label: "Latest Approval",
      timestamp: data.latestApproval.updatedAt,
      status:
        data.latestApproval.approvalStatus === "approved" ? "green" : "yellow",
      detail: data.latestApproval.approvalStatus.replace(/-/g, " "),
    });
  }

  if (data.latestValidation) {
    entries.push({
      id: generateId("etl"),
      type: "validation",
      label: "System Validation",
      timestamp: data.latestValidation.timestamp,
      status: scoreToStatus(data.latestValidation.overallScore),
      detail: `${data.latestValidation.overallScore}% · ${data.latestValidation.overallStatus}`,
    });
  }

  if (data.enterpriseReport?.executiveRecommendations.length) {
    const rec = data.enterpriseReport.executiveRecommendations[0];
    entries.push({
      id: generateId("etl"),
      type: "recommendation",
      label: "Executive Recommendation",
      timestamp: data.enterpriseReport.timestamp,
      status: rec.priority === "CRITICAL" ? "red" : "yellow",
      detail: rec.title,
    });
  }

  return entries.sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}
