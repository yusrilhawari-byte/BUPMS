"use client";

import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { Label } from "@/components/ui/label";

type SelectOption = { id: string; name: string };

export type MasterRecordFormValues = {
  code: string;
  name: string;
  description: string;
};

type MasterRecordFormProps = {
  title: string;
  values: MasterRecordFormValues;
  errors?: Partial<Record<keyof MasterRecordFormValues, string>>;
  isSubmitting?: boolean;
  submitLabel?: string;
  onChange: <K extends keyof MasterRecordFormValues>(
    field: K,
    value: MasterRecordFormValues[K]
  ) => void;
  onSubmit: () => void;
  onCancel?: () => void;
  extraFields?: React.ReactNode;
};

export function MasterRecordForm({
  title,
  values,
  errors = {},
  isSubmitting = false,
  submitLabel = "Save",
  onChange,
  onSubmit,
  onCancel,
  extraFields,
}: MasterRecordFormProps) {
  return (
    <form
      className="space-y-4 rounded-xl border border-border/60 bg-white p-6"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <h3 className="text-sm font-medium">{title}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <InputField
          id="code"
          label="Code"
          value={values.code}
          onChange={(value) => onChange("code", value)}
          error={errors.code}
          required
        />
        <InputField
          id="name"
          label="Name"
          value={values.name}
          onChange={(value) => onChange("name", value)}
          error={errors.name}
          required
        />
      </div>
      <InputField
        id="description"
        label="Description"
        value={values.description}
        onChange={(value) => onChange("description", value)}
        error={errors.description}
      />
      {extraFields}
      <div className="flex justify-end gap-2">
        {onCancel ? (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}

export function SelectField({
  id,
  label,
  value,
  options,
  onChange,
  error,
}: {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
      >
        <option value="">Select…</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
