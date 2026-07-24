"use client";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  EXPORT_FORMAT_LABELS,
  SUPPORTED_FORMATS,
} from "@/features/report-export/constants";
import type { ExportFormat, ExportInput } from "@/features/report-export/types";

type ExportMenuProps = {
  input: ExportInput | null;
  canExport: boolean;
  isExporting: boolean;
  onExport: (format: ExportFormat) => void;
};

export function ExportMenu({ input, canExport, isExporting, onExport }: ExportMenuProps) {
  if (!input) {
    return <p className="text-sm text-muted-foreground">Select a report to export.</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {SUPPORTED_FORMATS.map((format) => (
        <Button
          key={format}
          variant={format === "json" ? "default" : "outline"}
          size="sm"
          disabled={!canExport || isExporting}
          onClick={() => onExport(format)}
        >
          <Download className="mr-1.5 h-3.5 w-3.5" />
          {EXPORT_FORMAT_LABELS[format]}
        </Button>
      ))}
    </div>
  );
}
