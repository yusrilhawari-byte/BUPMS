import type { ExperienceStatusId } from "@/features/experience/constants/design-tokens";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import type { MissionControlOperationsReadModel } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";
import type { TimelineEventView } from "@/features/experience/types/investigation.types";

function mapStatus(color: string): ExperienceStatusId {
  if (color === "green" || color === "HEALTHY") return "healthy";
  if (color === "red" || color === "CRITICAL") return "critical";
  if (color === "orange" || color === "yellow" || color === "WARNING") return "attention";
  return "offline";
}

function mapTimelineType(
  type: string
): TimelineEventView["type"] {
  if (type === "execution") return "execution";
  if (type === "shift-report") return "logsheet";
  if (type === "approval") return "mission";
  if (type === "validation") return "validation";
  if (type === "recommendation") return "recommendation";
  return "evidence";
}

/** APP-007 Part I — Universal Engineering Timeline. */
export function mapEngineeringTimeline(
  report: ExecutiveDashboardReport,
  operations: MissionControlOperationsReadModel | null
): TimelineEventView[] {
  const events: TimelineEventView[] = [];

  report.timeline.forEach((entry) => {
    events.push({
      id: entry.id,
      type: mapTimelineType(entry.type),
      label: entry.label,
      timestamp: entry.timestamp,
      status: mapStatus(entry.status),
      detail: entry.detail,
    });
  });

  operations?.timeline.forEach((entry) => {
    events.push({
      id: `mc-${entry.id}`,
      type: "operator",
      label: entry.label,
      timestamp: entry.timestamp,
      status: mapStatus(entry.status),
      detail: "Mission Control event",
    });
  });

  report.liveDashboard.alarms?.forEach((alarm) => {
    events.push({
      id: `alarm-${alarm.id}`,
      type: "alarm",
      label: alarm.title,
      timestamp: report.timestamp,
      status: alarm.severity === "critical" ? "critical" : "attention",
      detail: alarm.message,
    });
  });

  operations?.operatorActivity.forEach((activity) => {
    events.push({
      id: `op-${activity.id}`,
      type: "operator",
      label: activity.action,
      timestamp: activity.timestamp,
      status: "information",
      detail: activity.operator,
    });
  });

  return events
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 20);
}
