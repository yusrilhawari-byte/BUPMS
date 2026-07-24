export type LogsheetFieldType =
  | "text"
  | "number"
  | "select"
  | "textarea"
  | "date"
  | "time"
  | "checkbox";

export type ValidationRuleType =
  | "required"
  | "min"
  | "max"
  | "decimal"
  | "unit"
  | "warning"
  | "error";

export type LogsheetValidationRule = {
  type: ValidationRuleType;
  value?: number | string;
  message?: string;
};

export type LogsheetSelectOption = {
  id: string;
  label: string;
};

export type LogsheetFieldTemplate = {
  id: string;
  label: string;
  type: LogsheetFieldType;
  unit?: string;
  placeholder?: string;
  defaultValue?: string | number | boolean;
  options?: LogsheetSelectOption[];
  validation?: LogsheetValidationRule[];
  colSpan?: 1 | 2;
};

export type LogsheetSectionTemplate = {
  id: string;
  title: string;
  description?: string;
  defaultOpen?: boolean;
  fields: LogsheetFieldTemplate[];
};

export type LogsheetTemplate = {
  id: string;
  title: string;
  description?: string;
  version: string;
  plantId: string;
  equipmentId?: string;
  sections: LogsheetSectionTemplate[];
};

export type LogsheetFieldValue = string | number | boolean | null;

export type LogsheetValues = Record<string, LogsheetFieldValue>;

export type ValidationSeverity = "error" | "warning";

export type FieldValidationResult = {
  fieldId: string;
  fieldLabel: string;
  severity: ValidationSeverity;
  message: string;
};

export type LogsheetValidationResult = {
  isValid: boolean;
  errors: FieldValidationResult[];
  warnings: FieldValidationResult[];
};

export type LogsheetDraftStatus = "draft" | "submitted";

export type LogsheetDraft = {
  id: string;
  templateId: string;
  status: LogsheetDraftStatus;
  values: LogsheetValues;
  createdAt: string;
  updatedAt: string;
  submittedAt?: string;
};

export type LogsheetSubmitResult = {
  success: boolean;
  draft: LogsheetDraft;
  message: string;
};

export type AutoSaveStatus = "idle" | "saving" | "saved" | "error";
