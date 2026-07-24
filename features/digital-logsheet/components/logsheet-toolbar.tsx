"use client";

import {
  Download,
  FileSpreadsheet,
  Printer,
  RotateCcw,
  Save,
  Send,
  Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { FUTURE_SPRINT_LABEL } from "@/features/digital-logsheet/constants/logsheet-config";
import { LogsheetAutoSaveIndicator } from "@/features/digital-logsheet/components/logsheet-auto-save-indicator";
import type { AutoSaveStatus } from "@/features/digital-logsheet/types";

type LogsheetToolbarProps = {
  autoSaveStatus: AutoSaveStatus;
  isDirty: boolean;
  lastSavedAt: string | null;
  isSubmitted: boolean;
  onSaveDraft: () => void;
  onSubmit: () => void;
  onReset: () => void;
};

function DisabledToolbarButton({
  label,
  icon: Icon,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Button
      variant="outline"
      size="sm"
      disabled
      title={FUTURE_SPRINT_LABEL}
      aria-label={`${label} — ${FUTURE_SPRINT_LABEL}`}
    >
      <Icon />
      {label}
    </Button>
  );
}

export function LogsheetToolbar({
  autoSaveStatus,
  isDirty,
  lastSavedAt,
  isSubmitted,
  onSaveDraft,
  onSubmit,
  onReset,
}: LogsheetToolbarProps) {
  return (
    <div className="sticky top-0 z-20 border-b border-border/70 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <LogsheetAutoSaveIndicator
          status={autoSaveStatus}
          isDirty={isDirty}
          lastSavedAt={lastSavedAt}
        />

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onSaveDraft}
            disabled={isSubmitted}
          >
            <Save />
            Save Draft
          </Button>
          <Button size="sm" onClick={onSubmit} disabled={isSubmitted}>
            <Send />
            Submit
          </Button>
          <Button variant="outline" size="sm" onClick={onReset}>
            <RotateCcw />
            Reset
          </Button>
          <DisabledToolbarButton label="Export Excel" icon={FileSpreadsheet} />
          <DisabledToolbarButton label="Import Excel" icon={Upload} />
          <DisabledToolbarButton label="Print" icon={Printer} />
          <DisabledToolbarButton label="Download" icon={Download} />
        </div>
      </div>
    </div>
  );
}
