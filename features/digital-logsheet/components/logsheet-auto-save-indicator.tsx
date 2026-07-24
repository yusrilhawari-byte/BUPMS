"use client";

import { memo } from "react";
import { AlertCircle, CheckCircle2, Cloud, Loader2 } from "lucide-react";

import type { AutoSaveStatus } from "@/features/digital-logsheet/types";
import { formatTimestamp } from "@/features/digital-logsheet/utils/field-utils";
import { cn } from "@/lib/utils";

type LogsheetAutoSaveIndicatorProps = {
  status: AutoSaveStatus;
  isDirty: boolean;
  lastSavedAt: string | null;
};

function LogsheetAutoSaveIndicatorInner({
  status,
  isDirty,
  lastSavedAt,
}: LogsheetAutoSaveIndicatorProps) {
  const label =
    status === "saving"
      ? "Saving draft…"
      : status === "saved" && !isDirty
        ? lastSavedAt
          ? `Saved ${formatTimestamp(lastSavedAt)}`
          : "All changes saved"
        : status === "error"
          ? "Auto-save failed"
          : isDirty
            ? "Unsaved changes"
            : "Up to date";

  const Icon =
    status === "saving"
      ? Loader2
      : status === "saved" && !isDirty
        ? CheckCircle2
        : status === "error"
          ? AlertCircle
          : Cloud;

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium",
        status === "error"
          ? "border-destructive/30 bg-destructive/5 text-destructive"
          : isDirty
            ? "border-amber-500/30 bg-amber-500/5 text-amber-700"
            : "border-border/70 bg-muted/20 text-muted-foreground"
      )}
      role="status"
      aria-live="polite"
    >
      <Icon
        className={cn("size-3.5", status === "saving" && "animate-spin")}
        aria-hidden="true"
      />
      {label}
    </div>
  );
}

export const LogsheetAutoSaveIndicator = memo(LogsheetAutoSaveIndicatorInner);
