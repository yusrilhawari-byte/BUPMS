import type {
  FieldValidationResult,
  LogsheetFieldTemplate,
  LogsheetFieldValue,
  LogsheetTemplate,
  LogsheetValidationResult,
  LogsheetValidationRule,
  LogsheetValues,
} from "@/features/digital-logsheet/types";

function parseNumeric(value: LogsheetFieldValue): number | null {
  if (value === null || value === "" || value === false) return null;
  if (typeof value === "number") return value;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function applyRule(
  field: LogsheetFieldTemplate,
  value: LogsheetFieldValue,
  rule: LogsheetValidationRule
): FieldValidationResult | null {
  const label = field.label;
  const message = rule.message;

  switch (rule.type) {
    case "required": {
      const empty =
        value === null ||
        value === "" ||
        (typeof value === "boolean" && value === false && field.type !== "checkbox");
      if (empty) {
        return {
          fieldId: field.id,
          fieldLabel: label,
          severity: "error",
          message: message ?? `${label} is required.`,
        };
      }
      return null;
    }
    case "min": {
      const num = parseNumeric(value);
      if (num === null) return null;
      const min = Number(rule.value);
      if (Number.isFinite(min) && num < min) {
        return {
          fieldId: field.id,
          fieldLabel: label,
          severity: "error",
          message: message ?? `${label} must be at least ${min}.`,
        };
      }
      return null;
    }
    case "max": {
      const num = parseNumeric(value);
      if (num === null) return null;
      const max = Number(rule.value);
      if (Number.isFinite(max) && num > max) {
        return {
          fieldId: field.id,
          fieldLabel: label,
          severity: "error",
          message: message ?? `${label} must not exceed ${max}.`,
        };
      }
      return null;
    }
    case "decimal": {
      if (value === null || value === "") return null;
      const str = String(value);
      const decimals = Number(rule.value ?? 2);
      const parts = str.split(".");
      if (parts.length === 2 && parts[1].length > decimals) {
        return {
          fieldId: field.id,
          fieldLabel: label,
          severity: "error",
          message:
            message ?? `${label} must have at most ${decimals} decimal place(s).`,
        };
      }
      return null;
    }
    case "unit": {
      if (field.unit && rule.value && field.unit !== rule.value) {
        return {
          fieldId: field.id,
          fieldLabel: label,
          severity: "warning",
          message:
            message ?? `${label} unit expected ${rule.value}, configured as ${field.unit}.`,
        };
      }
      return null;
    }
    case "warning": {
      const num = parseNumeric(value);
      const threshold = Number(rule.value);
      if (num !== null && Number.isFinite(threshold) && num > threshold) {
        return {
          fieldId: field.id,
          fieldLabel: label,
          severity: "warning",
          message: message ?? `${label} exceeds recommended threshold (${threshold}).`,
        };
      }
      return null;
    }
    case "error": {
      const num = parseNumeric(value);
      const threshold = Number(rule.value);
      if (num !== null && Number.isFinite(threshold) && num > threshold) {
        return {
          fieldId: field.id,
          fieldLabel: label,
          severity: "error",
          message: message ?? `${label} exceeds critical limit (${threshold}).`,
        };
      }
      return null;
    }
    default:
      return null;
  }
}

export function validateField(
  field: LogsheetFieldTemplate,
  value: LogsheetFieldValue
): FieldValidationResult[] {
  if (!field.validation?.length) return [];

  return field.validation
    .map((rule) => applyRule(field, value, rule))
    .filter((result): result is FieldValidationResult => result !== null);
}

export function validateLogsheet(
  template: LogsheetTemplate,
  values: LogsheetValues
): LogsheetValidationResult {
  const errors: FieldValidationResult[] = [];
  const warnings: FieldValidationResult[] = [];

  for (const section of template.sections) {
    for (const field of section.fields) {
      const value = values[field.id] ?? null;
      const results = validateField(field, value);
      for (const result of results) {
        if (result.severity === "error") {
          errors.push(result);
        } else {
          warnings.push(result);
        }
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

export function getFieldErrors(
  validation: LogsheetValidationResult,
  fieldId: string
): FieldValidationResult[] {
  return [...validation.errors, ...validation.warnings].filter(
    (r) => r.fieldId === fieldId
  );
}

export function getPrimaryFieldMessage(
  validation: LogsheetValidationResult,
  fieldId: string
): string | undefined {
  const error = validation.errors.find((r) => r.fieldId === fieldId);
  if (error) return error.message;
  const warning = validation.warnings.find((r) => r.fieldId === fieldId);
  return warning?.message;
}
