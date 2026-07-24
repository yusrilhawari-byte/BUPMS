"use client";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ExportFormat, ExportInput } from "@/features/report-export/types";

type ExportButtonProps = {
  input: ExportInput | null;
  format?: ExportFormat;
  label?: string;
  canExport: boolean;
  isExporting: boolean;
  onExport: (format: ExportFormat) => void;
};

export function ExportButton({
  input,
  format = "json",
  label = "Export",
  canExport,
  isExporting,
  onExport,
}: ExportButtonProps) {
  return (
    <Button
      size="sm"
      disabled={!input || !canExport || isExporting}
      onClick={() => input && onExport(format)}
    >
      <Download className="mr-1.5 h-3.5 w-3.5" />
      {isExporting ? "Exporting…" : label}
    </Button>
  );
}
