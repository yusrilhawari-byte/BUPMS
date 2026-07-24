import type { ShiftType } from "@/features/engineering-variable-registry/types";

export type SnapshotStatus =
  | "draft"
  | "building"
  | "completed"
  | "validated"
  | "committed"
  | "archived";

export type SnapshotEngineeringValue = {
  variableId: string;
  variableCode: string;
  variableName: string;
  observedValue: string | number | boolean | null;
  displayValue: string;
  unit: string;
  observationId: string;
  observedAt: string;
  collectionMethod: string;
  samplingStrategy: string;
};

export type SnapshotValidationSummary = {
  valid: boolean;
  requiredVariablesOk: boolean;
  missingVariables: string[];
  duplicateVariables: string[];
  alarmCount: number;
  warningCount: number;
  observationConsistencyOk: boolean;
  timestampConsistencyOk: boolean;
  messages: string[];
};

export type EngineeringSnapshot = {
  id: string;
  missionId: string;
  routeId: string | null;
  checkpointId: string | null;
  equipmentId: string;
  equipmentName: string;
  equipmentType: string;
  plantId: string;
  plantName: string;
  areaId: string;
  areaName: string;
  shift: ShiftType;
  shiftLabel: string;
  operatorId: string;
  operatorName: string;
  createdAt: string;
  completedAt: string | null;
  committedAt: string | null;
  observationCount: number;
  observationIds: string[];
  engineeringVariables: string[];
  engineeringValues: SnapshotEngineeringValue[];
  status: SnapshotStatus;
  validationSummary: SnapshotValidationSummary;
  metadata: Record<string, string>;
  updatedAt: string;
};

export type CreateSnapshotInput = {
  missionId: string;
  routeId?: string | null;
  checkpointId?: string | null;
  equipmentId: string;
  shift: ShiftType;
  operatorId: string;
  operatorName: string;
  plantId?: string;
  areaId?: string;
  metadata?: Record<string, string>;
};

export type SnapshotQuery = {
  missionId?: string;
  checkpointId?: string;
  routeId?: string;
  equipmentId?: string;
  status?: SnapshotStatus | "all";
  operatorId?: string;
  shift?: ShiftType;
  pipelineOnly?: boolean;
};

export type SnapshotStoreSnapshot = {
  snapshots: EngineeringSnapshot[];
};

export type CompleteSnapshotInput = {
  missionId: string;
  checkpointId: string;
  autoCommit?: boolean;
};
