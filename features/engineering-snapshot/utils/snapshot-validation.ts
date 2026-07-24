import { engineeringVariableCollectionService } from "@/features/engineering-variable-registry/services";
import { SNAPSHOT_TIMESTAMP_TOLERANCE_MS } from "@/features/engineering-snapshot/constants";
import type {
  EngineeringSnapshot,
  SnapshotEngineeringValue,
  SnapshotValidationSummary,
} from "@/features/engineering-snapshot/types";
import { engineeringObservationService } from "@/features/engineering-observation/services";

export function emptyValidationSummary(): SnapshotValidationSummary {
  return {
    valid: false,
    requiredVariablesOk: false,
    missingVariables: [],
    duplicateVariables: [],
    alarmCount: 0,
    warningCount: 0,
    observationConsistencyOk: true,
    timestampConsistencyOk: true,
    messages: [],
  };
}

export function validateSnapshotRecord(snapshot: EngineeringSnapshot): SnapshotValidationSummary {
  const messages: string[] = [];
  const variableCodes = snapshot.engineeringValues.map((v) => v.variableCode);
  const duplicateVariables = variableCodes.filter(
    (code, index) => variableCodes.indexOf(code) !== index
  );
  const uniqueDuplicates = [...new Set(duplicateVariables)];

  if (uniqueDuplicates.length > 0) {
    messages.push(`Duplicate variables: ${uniqueDuplicates.join(", ")}.`);
  }

  const expected = engineeringVariableCollectionService.findShiftVariables(snapshot.shift, {
    equipmentId: snapshot.equipmentId,
  });
  const requiredExpected = expected.filter((v) => v.collectionStrategy.required);
  const capturedCodes = new Set(variableCodes);
  const missingVariables = requiredExpected
    .filter((v) => !capturedCodes.has(v.code))
    .map((v) => v.code);

  if (missingVariables.length > 0) {
    messages.push(`Missing required variables: ${missingVariables.join(", ")}.`);
  }

  let alarmCount = 0;
  let warningCount = 0;
  let observationConsistencyOk = true;

  for (const obsId of snapshot.observationIds) {
    const obs = engineeringObservationService.findObservation(obsId);
    if (!obs) {
      observationConsistencyOk = false;
      messages.push(`Observation ${obsId} not found.`);
      continue;
    }
    if (obs.status !== "committed") {
      observationConsistencyOk = false;
      messages.push(`Observation ${obs.variableCode} is not committed.`);
    }
    if (obs.validationResult.alarmTriggered) alarmCount += 1;
    if (obs.validationResult.warningTriggered) warningCount += 1;
  }

  const timestamps = snapshot.engineeringValues.map((v) => new Date(v.observedAt).getTime());
  const timestampConsistencyOk =
    timestamps.length <= 1 ||
    Math.max(...timestamps) - Math.min(...timestamps) <= SNAPSHOT_TIMESTAMP_TOLERANCE_MS;

  if (!timestampConsistencyOk) {
    messages.push("Observation timestamps exceed allowed shift window.");
  }

  const requiredVariablesOk = missingVariables.length === 0;
  const valid =
    requiredVariablesOk &&
    uniqueDuplicates.length === 0 &&
    observationConsistencyOk &&
    timestampConsistencyOk &&
    snapshot.observationCount > 0;

  return {
    valid,
    requiredVariablesOk,
    missingVariables,
    duplicateVariables: uniqueDuplicates,
    alarmCount,
    warningCount,
    observationConsistencyOk,
    timestampConsistencyOk,
    messages,
  };
}

export function observationToEngineeringValue(
  observation: NonNullable<ReturnType<typeof engineeringObservationService.findObservation>>
): SnapshotEngineeringValue {
  return {
    variableId: observation.variableId,
    variableCode: observation.variableCode,
    variableName: observation.variableName,
    observedValue: observation.observedValue,
    displayValue: observation.displayValue,
    unit: observation.unit,
    observationId: observation.id,
    observedAt: observation.observedAt,
    collectionMethod: observation.collectionMethod,
    samplingStrategy: observation.samplingStrategy,
  };
}

export function isPipelineEligibleSnapshot(snapshot: EngineeringSnapshot): boolean {
  return snapshot.status === "committed";
}

export function isImmutableSnapshot(snapshot: EngineeringSnapshot): boolean {
  return snapshot.status === "committed" || snapshot.status === "archived";
}

export function nowIso(): string {
  return new Date().toISOString();
}
