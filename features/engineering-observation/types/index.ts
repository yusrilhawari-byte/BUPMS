import type { ShiftType } from "@/features/engineering-variable-registry/types";
import type { ObservationClassification } from "@/features/engineering-observation/constants/evidence-policy";

export type ObservationStatus =
  | "draft"
  | "validated"
  | "committed"
  | "rejected"
  | "archived";

export type EvidenceType =
  | "photo"
  | "comment"
  | "manual-reading"
  | "laboratory-result";

export type { ObservationClassification } from "@/features/engineering-observation/constants/evidence-policy";

export type ObservationEvidence = {
  type: EvidenceType;
  photoUrl?: string | null;
  comment?: string | null;
  manualReading?: string | null;
  laboratoryResult?: string | null;
  attachedAt: string;
};

export type ObservationValidationResult = {
  valid: boolean;
  passed: boolean;
  requiredOk: boolean;
  dataTypeOk: boolean;
  editableOk: boolean;
  evidenceOk: boolean;
  rangeOk: boolean;
  warningTriggered: boolean;
  alarmTriggered: boolean;
  messages: string[];
  severity: "none" | "warning" | "alarm" | "error";
};

export type EngineeringObservation = {
  id: string;
  missionId: string;
  checkpointId: string | null;
  equipmentId: string;
  variableId: string;
  variableCode: string;
  variableName: string;
  observedValue: string | number | boolean | null;
  displayValue: string;
  unit: string;
  observedAt: string;
  observedBy: string;
  observedByName: string;
  shift: ShiftType;
  shiftLabel: string;
  collectionMethod: string;
  samplingStrategy: string;
  evidence: ObservationEvidence[];
  comment: string | null;
  validationResult: ObservationValidationResult;
  status: ObservationStatus;
  metadata: Record<string, string>;
  createdAt: string;
  updatedAt: string;
  committedAt: string | null;
  rejectedAt: string | null;
  rejectionReason: string | null;
};

export type ObservationSession = {
  id: string;
  missionId: string;
  checkpointId: string | null;
  routeId: string | null;
  operatorId: string;
  operatorName: string;
  shift: ShiftType;
  shiftLabel: string;
  startedAt: string;
  completedAt: string | null;
  observationCount: number;
  validCount: number;
  warningCount: number;
  alarmCount: number;
  observationIds: string[];
};

export type CreateObservationInput = {
  missionId: string;
  checkpointId?: string | null;
  routeId?: string | null;
  equipmentId: string;
  variableId: string;
  variableCode: string;
  variableName: string;
  observedValue: string | number | boolean | null;
  unit: string;
  dataType: string;
  category?: string;
  observationClassification?: ObservationClassification;
  observedBy: string;
  observedByName: string;
  shift: ShiftType;
  collectionMethod: string;
  samplingStrategy: string;
  /** Derived from observation classification — not collection method. */
  evidenceRequired: boolean;
  editable: boolean;
  required: boolean;
  target: number | null;
  warningLow: number | null;
  warningHigh: number | null;
  alarmLow: number | null;
  alarmHigh: number | null;
  evidence?: ObservationEvidence[];
  comment?: string | null;
  metadata?: Record<string, string>;
};

export type UpdateObservationInput = {
  id: string;
  observedValue?: string | number | boolean | null;
  comment?: string | null;
  evidence?: ObservationEvidence[];
  metadata?: Record<string, string>;
};

export type ObservationQuery = {
  missionId?: string;
  checkpointId?: string;
  equipmentId?: string;
  variableId?: string;
  status?: ObservationStatus | "all";
  observedBy?: string;
  shift?: ShiftType;
  pipelineOnly?: boolean;
};

export type ObservationStoreSnapshot = {
  observations: EngineeringObservation[];
  sessions: ObservationSession[];
};

export type RejectObservationInput = {
  id: string;
  reason: string;
  rejectedBy: string;
};
