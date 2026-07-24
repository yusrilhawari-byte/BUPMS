"use client";

import { memo } from "react";
import { AlertTriangle } from "lucide-react";

import type { LogsheetValidationResult } from "@/features/digital-logsheet/types";

type LogsheetValidationSummaryProps = {
  validation: LogsheetValidationResult;
};

function LogsheetValidationSummaryInner({
  validation,
}: LogsheetValidationSummaryProps) {
  if (validation.errors.length === 0 && validation.warnings.length === 0) {
    return (
      <div
        className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-800"
        role="status"
      >
        All fields pass validation.
      </div>
    );
  }

  return (
    <div
      className="rounded-lg border border-border/70 bg-white px-4 py-4"
      role="region"
      aria-label="Validation summary"
    >
      {validation.errors.length > 0 ? (
        <div className="mb-4">
          <p className="mb-2 text-sm font-semibold text-destructive">
            {validation.errors.length} error(s)
          </p>
          <ul className="space-y-1 text-sm text-destructive">
            {validation.errors.map((item) => (
              <li key={`${item.fieldId}-error`}>
                <strong>{item.fieldLabel}:</strong> {item.message}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {validation.warnings.length > 0 ? (
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-700">
            <AlertTriangle className="size-4" aria-hidden="true" />
            {validation.warnings.length} warning(s)
          </p>
          <ul className="space-y-1 text-sm text-amber-800">
            {validation.warnings.map((item) => (
              <li key={`${item.fieldId}-warning`}>
                <strong>{item.fieldLabel}:</strong> {item.message}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export const LogsheetValidationSummary = memo(LogsheetValidationSummaryInner);
