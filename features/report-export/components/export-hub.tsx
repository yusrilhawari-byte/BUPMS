"use client";

import { useMemo, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { listAvailableReports } from "@/features/report-export/collectors/report-resolver";
import { DownloadHistory } from "@/features/report-export/components/download-history";
import { ExportMenu } from "@/features/report-export/components/export-menu";
import { ExportStatus } from "@/features/report-export/components/export-status";
import {
  REPORT_TYPE_LABELS,
  SUPPORTED_REPORT_TYPES,
} from "@/features/report-export/constants";
import { useReportExport, useReportExportActions } from "@/features/report-export/hooks";
import type { ExportFormat, ExportReportType } from "@/features/report-export/types";

type ExportHubProps = {
  userName: string;
  canExport: boolean;
};

export function ExportHub({ userName, canExport }: ExportHubProps) {
  const [reportType, setReportType] = useState<ExportReportType>("shift-report");
  const [reportId, setReportId] = useState("");
  const { isExporting, error, refreshKey, exportPdf, exportExcel, exportCsv, exportJson, exportPrint } =
    useReportExportActions();
  const { exports } = useReportExport({}, refreshKey);

  const availableReports = useMemo(
    () => listAvailableReports(reportType),
    [reportType, refreshKey]
  );

  const selectedId = reportId || availableReports[0]?.id || "";
  const exportInput = selectedId
    ? { reportType, reportId: selectedId, generatedBy: userName }
    : null;

  const handleExport = (format: ExportFormat) => {
    if (!exportInput) return;
    switch (format) {
      case "pdf":
        exportPdf(exportInput);
        break;
      case "excel":
        exportExcel(exportInput);
        break;
      case "csv":
        exportCsv(exportInput);
        break;
      case "json":
        exportJson(exportInput);
        break;
      case "print":
        exportPrint(exportInput);
        break;
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {error ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      ) : null}

      <Card className="rounded-xl border-border/60">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm">Universal Report Export</CardTitle>
          <ExportStatus status={isExporting ? "pending" : "ready"} />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="report-type">Report Type</Label>
              <select
                id="report-type"
                value={reportType}
                onChange={(e) => {
                  setReportType(e.target.value as ExportReportType);
                  setReportId("");
                }}
                className="flex h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
              >
                {SUPPORTED_REPORT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {REPORT_TYPE_LABELS[type]}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="report-id">Report</Label>
              <select
                id="report-id"
                value={selectedId}
                onChange={(e) => setReportId(e.target.value)}
                className="flex h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
              >
                {availableReports.length === 0 ? (
                  <option value="">No reports available</option>
                ) : (
                  availableReports.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))
                )}
              </select>
            </div>
          </div>

          <ExportMenu
            input={exportInput}
            canExport={canExport}
            isExporting={isExporting}
            onExport={handleExport}
          />
        </CardContent>
      </Card>

      <DownloadHistory exports={exports} />
    </div>
  );
}
