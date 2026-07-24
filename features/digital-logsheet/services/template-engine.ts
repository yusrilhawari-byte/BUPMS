import type {
  LogsheetFieldTemplate,
  LogsheetFieldValue,
  LogsheetTemplate,
  LogsheetValues,
} from "@/features/digital-logsheet/types";

export function buildInitialValues(template: LogsheetTemplate): LogsheetValues {
  const values: LogsheetValues = {};

  for (const section of template.sections) {
    for (const field of section.fields) {
      if (field.defaultValue !== undefined) {
        values[field.id] = field.defaultValue;
      } else if (field.type === "checkbox") {
        values[field.id] = false;
      } else {
        values[field.id] = "";
      }
    }
  }

  return values;
}

export function getAllFields(template: LogsheetTemplate): LogsheetFieldTemplate[] {
  return template.sections.flatMap((section) => section.fields);
}

export function getFieldById(
  template: LogsheetTemplate,
  fieldId: string
): LogsheetFieldTemplate | undefined {
  return getAllFields(template).find((field) => field.id === fieldId);
}

export function mergeValues(
  base: LogsheetValues,
  patch: Partial<LogsheetValues>
): LogsheetValues {
  return { ...base, ...patch } as LogsheetValues;
}

export function isValueDirty(
  current: LogsheetFieldValue,
  initial: LogsheetFieldValue
): boolean {
  return current !== initial;
}

export function isLogsheetDirty(
  template: LogsheetTemplate,
  current: LogsheetValues,
  initial: LogsheetValues
): boolean {
  return getAllFields(template).some((field) => {
    const currentValue = current[field.id] ?? null;
    const initialValue = initial[field.id] ?? null;
    return isValueDirty(currentValue, initialValue);
  });
}

export function getSectionFieldCount(sectionId: string, template: LogsheetTemplate): number {
  const section = template.sections.find((s) => s.id === sectionId);
  return section?.fields.length ?? 0;
}
