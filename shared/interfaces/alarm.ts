export type AlarmPriority = "critical" | "high" | "medium" | "low";

export type AlarmInvestigation = {
  workspaceRoute: string;
  issueId: string;
};

export interface IAlarm {
  id: string;
  issue: string;
  priority: AlarmPriority;
  startedAt: string;
  impact: string;
  quickAction: string;
  /** Links this alarm to a workspace investigation flow */
  investigation?: AlarmInvestigation;
}
