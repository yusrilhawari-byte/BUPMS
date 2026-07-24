import type { HealthStatus } from "@/shared/interfaces";
import type { Identifier, Timestamp } from "@/lib/core/types/common";

export const MISSION_CONTROL_OPERATIONS_READ_MODEL_ID =
  "read-model.mission-control-operations" as const;

export type WidgetInsight = {
  line1: string;
  line2?: string;
};

export type WidgetCardView = {
  title: string;
  bigNumber: string | number;
  badgeLabel: string;
  status: HealthStatus;
  insight: WidgetInsight;
  actionLabel: string;
};

export type JarvisSummaryView = {
  problem: string;
  cause: string;
  action: string;
  benefit: string;
  confidence: number;
};

export type KpiSummaryView = {
  id: string;
  label: string;
  value: string;
  status: HealthStatus;
  comparison?: string;
};

export type TimelineEventView = {
  id: string;
  timestamp: string;
  label: string;
  status: HealthStatus;
};

export type OperatorActivityView = {
  id: string;
  operator: string;
  action: string;
  timestamp: string;
};

export type MissionControlOperationsReadModel = {
  id: Identifier;
  plantHealth: WidgetCardView;
  predictions: WidgetCardView & { estimatedLoss: number };
  findings: WidgetCardView;
  recommendations: WidgetCardView & { estimatedSaving: number };
  knowledge: WidgetCardView;
  kpis: KpiSummaryView[];
  timeline: TimelineEventView[];
  jarvis: JarvisSummaryView;
  operatorActivity: OperatorActivityView[];
  meta: {
    lastUpdate: string;
    shift: string;
    userName: string;
  };
  lastProjectedAt: Timestamp;
  version: number;
};
