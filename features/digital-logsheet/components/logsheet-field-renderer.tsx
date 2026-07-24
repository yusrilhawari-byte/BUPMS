"use client";

import { memo } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getPrimaryFieldMessage } from "@/features/digital-logsheet/validation";
import type {
  LogsheetFieldTemplate,
  LogsheetFieldValue,
  LogsheetValidationResult,
} from "@/features/digital-logsheet/types";
import { toInputString } from "@/features/digital-logsheet/utils/field-utils";
import { cn } from "@/lib/utils";

type LogsheetFieldRendererProps = {
  field: LogsheetFieldTemplate;
  value: LogsheetFieldValue;
  validation: LogsheetValidationResult;
  onChange: (fieldId: string, value: LogsheetFieldValue) => void;
  disabled?: boolean;
};

function LogsheetFieldRendererInner({
  field,
  value,
  validation,
  onChange,
  disabled = false,
}: LogsheetFieldRendererProps) {
  const message = getPrimaryFieldMessage(validation, field.id);
  const hasError = validation.errors.some((item) => item.fieldId === field.id);
  const hasWarning =
    !hasError && validation.warnings.some((item) => item.fieldId === field.id);
  const errorId = message ? `${field.id}-message` : undefined;

  const label = (
    <Label htmlFor={field.id} className="text-sm font-medium">
      {field.label}
      {field.unit ? (
        <span className="ml-1 font-normal text-muted-foreground">({field.unit})</span>
      ) : null}
    </Label>
  );

  function renderControl() {
    switch (field.type) {
      case "textarea":
        return (
          <textarea
            id={field.id}
            value={toInputString(value)}
            placeholder={field.placeholder}
            disabled={disabled}
            rows={4}
            aria-invalid={hasError || undefined}
            aria-describedby={errorId}
            onChange={(event) => onChange(field.id, event.target.value)}
            className={cn(
              "w-full rounded-lg border border-border/70 bg-white px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
              hasError && "border-destructive",
              hasWarning && "border-amber-500"
            )}
          />
        );

      case "select":
        return (
          <select
            id={field.id}
            value={toInputString(value)}
            disabled={disabled}
            aria-invalid={hasError || undefined}
            aria-describedby={errorId}
            onChange={(event) => onChange(field.id, event.target.value)}
            className={cn(
              "h-11 w-full rounded-lg border border-border/70 bg-white px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
              hasError && "border-destructive",
              hasWarning && "border-amber-500"
            )}
          >
            <option value="">Select…</option>
            {field.options?.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case "checkbox":
        return (
          <div className="flex h-11 items-center gap-3">
            <Checkbox
              id={field.id}
              checked={Boolean(value)}
              disabled={disabled}
              onCheckedChange={(checked) => onChange(field.id, checked === true)}
            />
            <span className="text-sm text-muted-foreground">
              {Boolean(value) ? "Yes" : "No"}
            </span>
          </div>
        );

      case "number":
        return (
          <Input
            id={field.id}
            type="number"
            inputMode="decimal"
            value={toInputString(value)}
            placeholder={field.placeholder}
            disabled={disabled}
            aria-invalid={hasError || undefined}
            aria-describedby={errorId}
            onChange={(event) =>
              onChange(
                field.id,
                event.target.value === "" ? "" : Number(event.target.value)
              )
            }
            className={cn(
              "h-11 rounded-lg bg-white",
              hasError && "border-destructive",
              hasWarning && "border-amber-500"
            )}
          />
        );

      case "date":
      case "time":
      case "text":
      default:
        return (
          <Input
            id={field.id}
            type={field.type === "text" ? "text" : field.type}
            value={toInputString(value)}
            placeholder={field.placeholder}
            disabled={disabled}
            aria-invalid={hasError || undefined}
            aria-describedby={errorId}
            onChange={(event) => onChange(field.id, event.target.value)}
            className={cn(
              "h-11 rounded-lg bg-white",
              hasError && "border-destructive",
              hasWarning && "border-amber-500"
            )}
          />
        );
    }
  }

  return (
    <div
      className={cn("space-y-2", field.colSpan === 2 && "sm:col-span-2")}
    >
      {field.type !== "checkbox" ? label : null}
      {renderControl()}
      {field.type === "checkbox" ? label : null}
      {message ? (
        <p
          id={errorId}
          role="alert"
          className={cn(
            "text-xs",
            hasError ? "text-destructive" : "text-amber-700"
          )}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}

export const LogsheetFieldRenderer = memo(LogsheetFieldRendererInner);
