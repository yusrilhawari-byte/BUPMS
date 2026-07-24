import type { InspectionMissionItem } from "@/features/production-logsheet/types";

export type ValueValidationResult =
  | { valid: true }
  | { valid: false; message: string; severity: "warning" | "alarm" | "error" };

export function validateInspectionValue(
  item: InspectionMissionItem,
  value: string | number | boolean | null
): ValueValidationResult {
  if (item.required && (value === null || value === "")) {
    return { valid: false, message: "Required field.", severity: "error" };
  }

  if (!item.editable && value !== null && value !== "") {
    return { valid: false, message: "This field is read-only.", severity: "error" };
  }

  if (value === null || value === "" || typeof value === "boolean") {
    return { valid: true };
  }

  const numeric = typeof value === "number" ? value : Number(value);
  if (Number.isNaN(numeric)) {
    if (item.dataType === "text") return { valid: true };
    return { valid: false, message: "Enter a valid number.", severity: "error" };
  }

  if (item.alarmLow !== null && numeric < item.alarmLow) {
    return {
      valid: false,
      message: `Below alarm low (${item.alarmLow} ${item.unit}).`,
      severity: "alarm",
    };
  }
  if (item.alarmHigh !== null && numeric > item.alarmHigh) {
    return {
      valid: false,
      message: `Above alarm high (${item.alarmHigh} ${item.unit}).`,
      severity: "alarm",
    };
  }
  if (item.warningLow !== null && numeric < item.warningLow) {
    return {
      valid: false,
      message: `Below warning low (${item.warningLow} ${item.unit}).`,
      severity: "warning",
    };
  }
  if (item.warningHigh !== null && numeric > item.warningHigh) {
    return {
      valid: false,
      message: `Above warning high (${item.warningHigh} ${item.unit}).`,
      severity: "warning",
    };
  }

  return { valid: true };
}
