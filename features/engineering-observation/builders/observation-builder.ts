import { getShiftLabel } from "@/features/production-logsheet/utils/shift-mapper";
import type {
  CreateObservationInput,
  EngineeringObservation,
  ObservationSession,
} from "@/features/engineering-observation/types";
import {
  formatDisplayValue,
  validateObservationValue,
} from "@/features/engineering-observation/utils/observation-validation";
import { classifyObservation } from "@/features/engineering-observation/constants/evidence-policy";
import { generateId } from "@/lib/core/utils/id";
import { nowIso } from "@/features/engineering-observation/utils";

export function buildObservation(input: CreateObservationInput): EngineeringObservation {
  const timestamp = nowIso();
  const observationClassification =
    input.observationClassification ??
    classifyObservation({
      variableCode: input.variableCode,
      variableName: input.variableName,
      category: input.category,
      dataType: input.dataType,
    });
  const validationResult = validateObservationValue({
    ...input,
    observationClassification,
  });
  const evidence = input.evidence ?? [];

  if (input.comment) {
    evidence.push({
      type: "comment",
      comment: input.comment,
      attachedAt: timestamp,
    });
  }

  return {
    id: generateId("observation"),
    missionId: input.missionId,
    checkpointId: input.checkpointId ?? null,
    equipmentId: input.equipmentId,
    variableId: input.variableId,
    variableCode: input.variableCode,
    variableName: input.variableName,
    observedValue: input.observedValue,
    displayValue: formatDisplayValue(input.observedValue, input.unit),
    unit: input.unit,
    observedAt: timestamp,
    observedBy: input.observedBy,
    observedByName: input.observedByName,
    shift: input.shift,
    shiftLabel: getShiftLabel(input.shift),
    collectionMethod: input.collectionMethod,
    samplingStrategy: input.samplingStrategy,
    evidence,
    comment: input.comment ?? null,
    validationResult,
    status: "draft",
    metadata: {
      routeId: input.routeId ?? "",
      dataType: input.dataType,
      category: input.category ?? "",
      observationClassification,
      ...input.metadata,
    },
    createdAt: timestamp,
    updatedAt: timestamp,
    committedAt: null,
    rejectedAt: null,
    rejectionReason: null,
  };
}

export function buildSessionFromObservations(
  missionId: string,
  checkpointId: string | null,
  routeId: string | null,
  operatorId: string,
  operatorName: string,
  shift: EngineeringObservation["shift"],
  observations: EngineeringObservation[]
): ObservationSession {
  const validCount = observations.filter((o) => o.validationResult.passed).length;
  const warningCount = observations.filter((o) => o.validationResult.warningTriggered).length;
  const alarmCount = observations.filter((o) => o.validationResult.alarmTriggered).length;

  return {
    id: generateId("obs-session"),
    missionId,
    checkpointId,
    routeId,
    operatorId,
    operatorName,
    shift,
    shiftLabel: getShiftLabel(shift),
    startedAt: observations[0]?.createdAt ?? nowIso(),
    completedAt: null,
    observationCount: observations.length,
    validCount,
    warningCount,
    alarmCount,
    observationIds: observations.map((o) => o.id),
  };
}
