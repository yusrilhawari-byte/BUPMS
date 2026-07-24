import type { EngineeringSessionStatus } from "@/features/engineering-session/types";
import type { Identifier, Timestamp } from "@/lib/core/types/common";

export const MISSION_CONTROL_SUMMARY_READ_MODEL_ID =
  "read-model.mission-control-summary" as const;

export type SessionSummaryItem = {
  id: string;
  boiler: string;
  status: EngineeringSessionStatus | "rejected";
  operator: string;
  updatedAt: string;
};

export type MissionControlSummaryReadModel = {
  id: Identifier;
  draft: number;
  submitted: number;
  approved: number;
  rejected: number;
  closed: number;
  total: number;
  sessions: Record<string, SessionSummaryItem>;
  recentSessions: SessionSummaryItem[];
  lastProjectedAt: Timestamp;
  version: number;
};

