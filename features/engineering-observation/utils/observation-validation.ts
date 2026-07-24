import {
  classifyObservation,
  isEvidenceRequiredForClassification,
} from "@/features/engineering-observation/constants/evidence-policy";
import type {
  CreateObservationInput,
  EngineeringObservation,
  ObservationClassification,
  ObservationEvidence,
  ObservationValidationResult,
} from "@/features/engineering-observation/types";

export function formatDisplayValue(
  value: string | number | boolean | null,
  unit: string
): string {
  if (value === null || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return unit ? `${value} ${unit}` : String(value);
}

type ObservationValidationInput = Pick<
  CreateObservationInput,
  | "observedValue"
  | "dataType"
  | "required"
  | "editable"
  | "variableCode"
  | "variableName"
  | "category"
  | "observationClassification"
  | "target"
  | "warningLow"
  | "warningHigh"
  | "alarmLow"
  | "alarmHigh"
  | "evidence"
  | "unit"
>;

export function resolveObservationClassification(
  input: Pick<
    ObservationValidationInput,
    "variableCode" | "variableName" | "category" | "dataType" | "observationClassification"
  >
): ObservationClassification {
  if (input.observationClassification) {
    return input.observationClassification;
  }

  return classifyObservation({
    variableCode: input.variableCode,
    variableName: input.variableName,
    category: input.category,
    dataType: input.dataType,
  });
}

export function buildValidationInputFromObservation(
  observation: EngineeringObservation,
  overrides?: Partial<Pick<ObservationValidationInput, "observedValue" | "evidence">>
): ObservationValidationInput {
  const classification = observation.metadata.observationClassification as
    | ObservationClassification
    | undefined;

  return {
    observedValue: overrides?.observedValue ?? observation.observedValue,
    dataType: observation.metadata.dataType ?? "number",
    required: observation.metadata.required === "true",
    editable: observation.metadata.editable !== "false",
    variableCode: observation.variableCode,
    variableName: observation.variableName,
    category: observation.metadata.category,
    observationClassification: classification,
    target: observation.metadata.target ? Number(observation.metadata.target) : null,
    warningLow: observation.metadata.warningLow ? Number(observation.metadata.warningLow) : null,
    warningHigh: observation.metadata.warningHigh ? Number(observation.metadata.warningHigh) : null,
    alarmLow: observation.metadata.alarmLow ? Number(observation.metadata.alarmLow) : null,
    alarmHigh: observation.metadata.alarmHigh ? Number(observation.metadata.alarmHigh) : null,
    evidence: overrides?.evidence ?? observation.evidence,
    unit: observation.unit,
  };
}

export function validateObservationValue(
  input: ObservationValidationInput
): ObservationValidationResult {
  const messages: string[] = [];
  let severity: ObservationValidationResult["severity"] = "none";

  const requiredOk =
    !input.required ||
    (input.observedValue !== null && input.observedValue !== "");
  if (!requiredOk) messages.push("Required field.");

  const editableOk =
    input.editable ||
    input.observedValue === null ||
    input.observedValue === "";
  if (!editableOk) messages.push("Field is read-only.");

  let dataTypeOk = true;
  if (
    input.observedValue !== null &&
    input.observedValue !== "" &&
    typeof input.observedValue !== "boolean"
  ) {
    if (input.dataType === "number" || input.dataType === "percentage" || input.dataType === "integer") {
      const numeric = typeof input.observedValue === "number" ? input.observedValue : Number(input.observedValue);
      dataTypeOk = !Number.isNaN(numeric);
      if (!dataTypeOk) messages.push("Invalid numeric value.");
    }
  }

  const observationClassification = resolveObservationClassification(input);
  const evidenceRequired = isEvidenceRequiredForClassification(observationClassification);
  const evidenceOk =
    !evidenceRequired ||
    (input.evidence !== undefined && input.evidence.length > 0);
  if (!evidenceOk) {
    messages.push("Evidence is required for this observation type.");
  }

  let rangeOk = true;
  let warningTriggered = false;
  let alarmTriggered = false;

  if (
    input.observedValue !== null &&
    input.observedValue !== "" &&
    typeof input.observedValue !== "boolean"
  ) {
    const numeric =
      typeof input.observedValue === "number"
        ? input.observedValue
        : Number(input.observedValue);

    if (!Number.isNaN(numeric)) {
      if (input.alarmLow !== null && numeric < input.alarmLow) {
        alarmTriggered = true;
        rangeOk = false;
        messages.push(`Below alarm low (${input.alarmLow} ${input.unit}).`);
        severity = "alarm";
      }
      if (input.alarmHigh !== null && numeric > input.alarmHigh) {
        alarmTriggered = true;
        rangeOk = false;
        messages.push(`Above alarm high (${input.alarmHigh} ${input.unit}).`);
        severity = "alarm";
      }
      if (input.warningLow !== null && numeric < input.warningLow) {
        warningTriggered = true;
        if (severity === "none") severity = "warning";
        messages.push(`Below warning low (${input.warningLow} ${input.unit}).`);
      }
      if (input.warningHigh !== null && numeric > input.warningHigh) {
        warningTriggered = true;
        if (severity === "none") severity = "warning";
        messages.push(`Above warning high (${input.warningHigh} ${input.unit}).`);
      }
      if (input.target !== null && numeric === input.target) {
        messages.push(`At target (${input.target} ${input.unit}).`);
      }
    }
  }

  const hardFail = !requiredOk || !dataTypeOk || !editableOk || !evidenceOk;
  if (hardFail && severity === "none") severity = "error";

  return {
    valid: !hardFail,
    passed: !hardFail && !alarmTriggered,
    requiredOk,
    dataTypeOk,
    editableOk,
    evidenceOk,
    rangeOk: rangeOk && !alarmTriggered,
    warningTriggered,
    alarmTriggered,
    messages,
    severity,
  };
}

export function buildCommentEvidence(comment: string): ObservationEvidence {
  return {
    type: "comment",
    comment,
    attachedAt: new Date().toISOString(),
  };
}

export function buildManualReadingEvidence(reading: string): ObservationEvidence {
  return {
    type: "manual-reading",
    manualReading: reading,
    attachedAt: new Date().toISOString(),
  };
}
