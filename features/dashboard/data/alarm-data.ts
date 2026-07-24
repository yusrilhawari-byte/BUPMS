import { BOILER_HEALTH_INDEX } from "@/features/dashboard/data/jarvis-data";
import type { IAlarm } from "@/shared/interfaces";

export const ALARM_DATA: IAlarm[] = [
  {
    id: "issue-1",
    issue: BOILER_HEALTH_INDEX.topFindings[0] ?? "Boiler B combustion degradation",
    priority: BOILER_HEALTH_INDEX.healthStatus === "critical" ? "critical" : "high",
    startedAt: "08:12",
    impact: BOILER_HEALTH_INDEX.executiveSummary.businessImplication.slice(0, 80),
    quickAction: "Investigate",
    investigation: {
      workspaceRoute: "/boiler",
      issueId: "issue-1",
    },
  },
  {
    id: "issue-2",
    issue: "Condensate return below 80% threshold",
    priority: "critical",
    startedAt: "07:45",
    impact: "Makeup water +12%",
    quickAction: "Inspect traps",
  },
  {
    id: "issue-3",
    issue: "Softener regeneration cycle delayed",
    priority: "medium",
    startedAt: "06:30",
    impact: "Hardness risk in 2h",
    quickAction: "Schedule regen",
  },
];
