import type { ShiftType } from "@/features/engineering-variable-registry/types";
import type {
  InspectionMissionItem,
  MissionProgress,
} from "@/features/production-logsheet/types";

/** Shared status for routes and checkpoints. */
export type RouteCheckpointStatus =
  | "pending"
  | "ready"
  | "in-progress"
  | "completed"
  | "skipped"
  | "overdue";

export type CheckpointGroup = {
  key: string;
  label: string;
  checkpointIds: string[];
  sequence: number;
};

export type InspectionCheckpoint = {
  id: string;
  routeId: string;
  equipmentId: string;
  equipmentName: string;
  equipmentTag: string;
  areaId: string;
  areaName: string;
  sequence: number;
  groupKey: string;
  groupLabel: string;
  estimatedWalkingMinutes: number;
  estimatedInspectionMinutes: number;
  missionId: string | null;
  missionItems: InspectionMissionItem[];
  progress: MissionProgress;
  status: RouteCheckpointStatus;
  completedAt: string | null;
  skippedReason: string | null;
};

export type RouteProgress = {
  totalCheckpoints: number;
  completed: number;
  remaining: number;
  skipped: number;
  overdue: number;
  progressPercent: number;
  estimatedRemainingMinutes: number;
  currentCheckpointIndex: number;
};

export type InspectionRoute = {
  id: string;
  plantId: string;
  plantName: string;
  areaId: string;
  areaName: string;
  shift: ShiftType;
  shiftLabel: string;
  description: string;
  status: RouteCheckpointStatus;
  checkpointCount: number;
  estimatedDurationMinutes: number;
  checkpoints: InspectionCheckpoint[];
  progress: RouteProgress;
  currentCheckpointIndex: number;
  sequence: string[];
  groups: CheckpointGroup[];
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  createdByName: string;
};

export type GenerateRouteInput = {
  plantId: string;
  areaId: string;
  userId: string;
  userName: string;
  shift?: ShiftType;
  at?: Date;
  responsibleRole?: import("@/features/engineering-variable-registry/types").ResponsibleRole;
  routeTemplateId?: string;
};

export type RouteQuery = {
  plantId?: string;
  areaId?: string;
  shift?: ShiftType;
  status?: RouteCheckpointStatus | "all";
  userId?: string;
};

export type SkipCheckpointInput = {
  routeId: string;
  checkpointId: string;
  reason: string;
  userId: string;
  userName: string;
};
