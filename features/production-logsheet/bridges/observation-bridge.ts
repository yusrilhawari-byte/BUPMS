import {
  classifyObservation,
  resolveEvidenceRequired,
} from "@/features/engineering-observation/constants/evidence-policy";
import type { InspectionMissionItem } from "@/features/production-logsheet/types";
import type { ShiftType } from "@/features/engineering-variable-registry/types";
import { engineeringObservationService } from "@/features/engineering-observation/services";
import { recordCommittedObservationInSnapshot } from "@/features/engineering-snapshot/bridges/observation-bridge";
import type {
  CreateObservationInput,
  EngineeringObservation,
} from "@/features/engineering-observation/types";

export type ObservationSubmissionContext = {
  missionId: string;
  checkpointId?: string | null;
  routeId?: string | null;
  equipmentId: string;
  shift: ShiftType;
  userId: string;
  userName: string;
  comment?: string | null;
};

export function recordObservationFromSubmission(
  item: InspectionMissionItem,
  value: string | number | boolean | null,
  context: ObservationSubmissionContext
): EngineeringObservation {
  const observationClassification =
    item.observationClassification ??
    classifyObservation({
      variableCode: item.variableCode,
      variableName: item.variableName,
      category: item.category,
      dataType: item.dataType,
    });
  const evidenceRequired = resolveEvidenceRequired({
    variableCode: item.variableCode,
    variableName: item.variableName,
    category: item.category,
    dataType: item.dataType,
    observationClassification,
  });

  const input: CreateObservationInput = {
    missionId: context.missionId,
    checkpointId: context.checkpointId ?? null,
    routeId: context.routeId ?? null,
    equipmentId: context.equipmentId,
    variableId: item.variableId,
    variableCode: item.variableCode,
    variableName: item.variableName,
    observedValue: value,
    unit: item.unit,
    dataType: item.dataType,
    category: item.category,
    observationClassification,
    observedBy: context.userId,
    observedByName: context.userName,
    shift: context.shift,
    collectionMethod: item.collectionMethod,
    samplingStrategy: item.samplingStrategy,
    evidenceRequired,
    editable: item.editable,
    required: item.required,
    target: item.target,
    warningLow: item.warningLow,
    warningHigh: item.warningHigh,
    alarmLow: item.alarmLow,
    alarmHigh: item.alarmHigh,
    comment: context.comment ?? null,
    metadata: {
      missionItemId: item.id,
      required: String(item.required),
      editable: String(item.editable),
      evidenceRequired: String(evidenceRequired),
      observationClassification,
      category: item.category,
      target: item.target !== null ? String(item.target) : "",
      warningLow: item.warningLow !== null ? String(item.warningLow) : "",
      warningHigh: item.warningHigh !== null ? String(item.warningHigh) : "",
      alarmLow: item.alarmLow !== null ? String(item.alarmLow) : "",
      alarmHigh: item.alarmHigh !== null ? String(item.alarmHigh) : "",
    },
  };

  const draft = engineeringObservationService.createObservation(input);
  engineeringObservationService.validateObservation(draft.id);
  const committed = engineeringObservationService.commitObservation(draft.id);
  recordCommittedObservationInSnapshot(committed);
  return committed;
}
