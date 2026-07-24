import type { ExperienceStatusId } from "@/features/experience/constants/design-tokens";
import type { PlantActivityView } from "@/features/experience/types/executive-view.types";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import type { MissionControlOperationsReadModel } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";

function mapStatusColor(color: string): ExperienceStatusId {
  if (color === "green" || color === "HEALTHY") return "healthy";
  if (color === "red" || color === "CRITICAL") return "critical";
  if (color === "orange" || color === "yellow" || color === "WARNING") return "attention";
  return "offline";
}

type ActivityCategory =
  | "mission"
  | "execution"
  | "recommendation"
  | "logsheet"
  | "equipment"
  | "validation"
  | "alarm"
  | "operator";

/** APP-007 Part J — One engineering story across all plant events. */
export function mapLivePlantActivity(
  report: ExecutiveDashboardReport,
  operations: MissionControlOperationsReadModel | null
): PlantActivityView[] {
  const events: Array<PlantActivityView & { category: ActivityCategory }> = [];

  report.timeline.forEach((entry) => {
    const category: ActivityCategory =
      entry.type === "execution"
        ? "execution"
        : entry.type === "shift-report"
          ? "logsheet"
          : entry.type === "approval"
            ? "mission"
            : entry.type === "validation"
              ? "validation"
              : "mission";

    events.push({
      id: entry.id,
      label: entry.label,
      timestamp: entry.timestamp,
      status: mapStatusColor(entry.status),
      detail: entry.detail,
      category,
    });
  });

  report.recommendations.slice(0, 5).forEach((rec) => {
    events.push({
      id: `rec-${rec.id}`,
      label: rec.title,
      timestamp: report.timestamp,
      status: rec.priority === "high" || rec.priority === "P1" ? "attention" : "information",
      detail: `${rec.horizon} horizon recommendation`,
      category: "recommendation",
    });
  });

  report.liveDashboard.alarms?.forEach((alarm) => {
    events.push({
      id: `alarm-${alarm.id}`,
      label: alarm.title,
      timestamp: report.timestamp,
      status: alarm.severity === "critical" ? "critical" : "attention",
      detail: alarm.message,
      category: "alarm",
    });
  });

  operations?.operatorActivity.forEach((activity) => {
    events.push({
      id: `op-${activity.id}`,
      label: activity.action,
      timestamp: activity.timestamp,
      status: "information",
      detail: activity.operator,
      category: "operator",
    });
  });

  if (operations?.recommendations) {
    events.push({
      id: "mc-recommendations",
      label: operations.recommendations.title,
      timestamp: operations.meta.lastUpdate,
      status: mapStatusColor(operations.recommendations.status),
      detail: operations.recommendations.insight.line1,
      category: "recommendation",
    });
  }

  if (operations?.findings) {
    events.push({
      id: "mc-findings",
      label: operations.findings.title,
      timestamp: operations.meta.lastUpdate,
      status: mapStatusColor(operations.findings.status),
      detail: operations.findings.insight.line1,
      category: "equipment",
    });
  }

  if (operations?.plantHealth) {
    events.push({
      id: "mc-plant-health",
      label: operations.plantHealth.title,
      timestamp: operations.meta.lastUpdate,
      status: mapStatusColor(operations.plantHealth.status),
      detail: operations.plantHealth.insight.line1,
      category: "equipment",
    });
  }

  return events
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10);
}
