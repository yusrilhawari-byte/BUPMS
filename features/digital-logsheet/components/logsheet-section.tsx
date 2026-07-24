"use client";

import { memo } from "react";
import { ChevronDown } from "lucide-react";

import { LogsheetFieldRenderer } from "@/features/digital-logsheet/components/logsheet-field-renderer";
import type {
  LogsheetFieldValue,
  LogsheetSectionTemplate,
  LogsheetValidationResult,
  LogsheetValues,
} from "@/features/digital-logsheet/types";
import { cn } from "@/lib/utils";

type LogsheetSectionProps = {
  section: LogsheetSectionTemplate;
  values: LogsheetValues;
  validation: LogsheetValidationResult;
  collapsed: boolean;
  onToggle: (sectionId: string) => void;
  onChange: (fieldId: string, value: LogsheetFieldValue) => void;
  disabled?: boolean;
};

function LogsheetSectionInner({
  section,
  values,
  validation,
  collapsed,
  onToggle,
  onChange,
  disabled = false,
}: LogsheetSectionProps) {
  const sectionErrors = validation.errors.filter((item) =>
    section.fields.some((field) => field.id === item.fieldId)
  ).length;

  return (
    <section className="overflow-hidden rounded-xl border border-border/70 bg-white shadow-sm">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-muted/20"
        onClick={() => onToggle(section.id)}
        aria-expanded={!collapsed}
        aria-controls={`section-${section.id}`}
      >
        <div>
          <h2 className="text-base font-semibold">{section.title}</h2>
          {section.description ? (
            <p className="mt-1 text-sm text-muted-foreground">
              {section.description}
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          {sectionErrors > 0 ? (
            <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
              {sectionErrors} error(s)
            </span>
          ) : null}
          <ChevronDown
            className={cn(
              "size-4 shrink-0 text-muted-foreground transition-transform",
              collapsed && "-rotate-90"
            )}
            aria-hidden="true"
          />
        </div>
      </button>

      {!collapsed ? (
        <div
          id={`section-${section.id}`}
          className="grid gap-4 border-t border-border/70 px-5 py-5 sm:grid-cols-2"
        >
          {section.fields.map((field) => (
            <LogsheetFieldRenderer
              key={field.id}
              field={field}
              value={values[field.id] ?? null}
              validation={validation}
              onChange={onChange}
              disabled={disabled}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

export const LogsheetSection = memo(LogsheetSectionInner);
