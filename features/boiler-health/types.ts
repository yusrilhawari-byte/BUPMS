import type { HealthStatus } from "@/shared/interfaces";
import type { IKpiCard } from "@/shared/interfaces";
import type { WorkspaceTimelineSummary } from "@/features/engineering-health/history/map-to-workspace";

export type BoilerIdentity = {
  boilerName: string;
  equipmentId: string;
  capacity: string;
  boilerType: string;
  fuelType: string;
  status: HealthStatus;
  statusLabel: string;
  runningHours: string;
  lastUpdated: string;
};

export type BoilerHealthScoreData = {
  score: number;
  status: HealthStatus;
  category: string;
};

export type HealthBreakdownItem = {
  id: string;
  label: string;
  score: number;
  status: HealthStatus;
};

export type PriorityIssue = {
  id: string;
  title: string;
  impact: string;
  confidence: number;
};

export type QuickActionItem = {
  id: string;
  label: string;
};

export type BoilerHealthData = {
  identity: BoilerIdentity;
  healthScore: BoilerHealthScoreData;
  breakdown: HealthBreakdownItem[];
  executiveKpis: IKpiCard[];
  priorityIssue: PriorityIssue;
  quickActions: QuickActionItem[];
  timeline?: WorkspaceTimelineSummary;
};
