import type { ResponsibleRole, ShiftType } from "@/features/engineering-variable-registry/types";
import type { ObservationClassification } from "@/features/engineering-observation/types";

export type MissionStatus =
  | "pending"
  | "in-progress"
  | "completed"
  | "overdue"
  | "skipped"
  | "cancelled";

export type InspectionItemStatus =
  | "pending"
  | "completed"
  | "skipped"
  | "overdue";

export type InspectionMissionItem = {
  id: string;
  variableId: string;
  variableCode: string;
  variableName: string;
  category: string;
  unit: string;
  dataType: string;
  source: string;
  currentValue: string | number | boolean | null;
  target: number | null;
  warningLow: number | null;
  warningHigh: number | null;
  alarmLow: number | null;
  alarmHigh: number | null;
  editable: boolean;
  required: boolean;
  collectionMethod: string;
  collectionFrequency: string;
  samplingStrategy: string;
  evidenceRequired: boolean;
  observationClassification?: ObservationClassification;
  status: InspectionItemStatus;
  dueAt: string | null;
  completedAt: string | null;
  completedBy: string | null;
  skipReason: string | null;
  validationMessage: string | null;
  displayOrder: number;
  estimatedMinutes: number;
};

export type InspectionMission = {
  id: string;
  shift: ShiftType;
  shiftLabel: string;
  plantId: string;
  plantName: string;
  areaId: string;
  areaName: string;
  equipmentId: string;
  equipmentName: string;
  equipmentTag: string;
  status: MissionStatus;
  progress: MissionProgress;
  items: InspectionMissionItem[];
  dueVariableIds: string[];
  completedVariableIds: string[];
  overdueVariableIds: string[];
  skippedVariableIds: string[];
  estimatedDurationMinutes: number;
  startedAt: string | null;
  completedAt: string | null;
  pausedAt: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  createdByName: string;
};

export type MissionProgress = {
  totalItems: number;
  completed: number;
  remaining: number;
  skipped: number;
  overdue: number;
  progressPercent: number;
  estimatedRemainingMinutes: number;
};

export type GenerateMissionInput = {
  equipmentId: string;
  shift?: ShiftType;
  at?: Date;
  userId: string;
  userName: string;
  plantId?: string;
  areaId?: string;
  responsibleRole?: ResponsibleRole;
};

export type MissionQuery = {
  equipmentId?: string;
  shift?: ShiftType;
  status?: MissionStatus | "all";
  plantId?: string;
  areaId?: string;
  userId?: string;
};

/** Route navigation access — does not mutate mission lifecycle status. */
export type MissionAccessMode = "editable" | "read-only";

export type MissionActivationResult = {
  mission: InspectionMission;
  accessMode: MissionAccessMode;
};

export type LogsheetRuntimeContext = {
  currentShift: ShiftType;
  currentShiftLabel: string;
  currentTime: string;
  currentUserId: string | null;
  currentUserName: string | null;
  currentEquipmentId: string | null;
  currentMissionId: string | null;
  currentMissionAccessMode: MissionAccessMode | null;
  currentRouteId: string | null;
  currentCheckpointId: string | null;
};

export type InspectionValueInput = {
  missionId: string;
  itemId: string;
  value: string | number | boolean | null;
  userId: string;
  userName: string;
  /** APP-003C: context for engineering observation recording. */
  observationContext?: {
    checkpointId?: string | null;
    routeId?: string | null;
    equipmentId: string;
    shift: ShiftType;
    comment?: string | null;
  };
};

export type SkipItemInput = {
  missionId: string;
  itemId: string;
  reason: string;
  userId: string;
  userName: string;
};

import type { InspectionRoute } from "@/features/production-logsheet/types/route";

export type LogsheetStoreSnapshot = {
  missions: InspectionMission[];
  routes: InspectionRoute[];
};

export * from "./route";
