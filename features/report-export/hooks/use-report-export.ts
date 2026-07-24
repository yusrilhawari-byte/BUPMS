"use client";

import { useCallback, useMemo, useState } from "react";

import { reportExportService } from "@/features/report-export/services";
import type { ExportInput, ExportQuery } from "@/features/report-export/types";

export function useReportExport(query: ExportQuery = {}, refreshKey?: string | number) {
  const exports = useMemo(
    () => reportExportService.listExports(query),
    [query.reportType, query.generatedBy, refreshKey]
  );

  return { exports };
}

export function useReportExportActions() {
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const runExport = useCallback(
    async (action: () => void) => {
      setIsExporting(true);
      setError(null);
      try {
        action();
        setRefreshKey((k) => k + 1);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Export failed.");
      } finally {
        setIsExporting(false);
      }
    },
    []
  );

  const exportPdf = useCallback(
    (input: ExportInput) => runExport(() => reportExportService.exportPDF(input)),
    [runExport]
  );

  const exportExcel = useCallback(
    (input: ExportInput) => runExport(() => reportExportService.exportExcel(input)),
    [runExport]
  );

  const exportCsv = useCallback(
    (input: ExportInput) => runExport(() => reportExportService.exportCSV(input)),
    [runExport]
  );

  const exportJson = useCallback(
    (input: ExportInput) => runExport(() => reportExportService.exportJSON(input)),
    [runExport]
  );

  const exportPrint = useCallback(
    (input: ExportInput) => runExport(() => reportExportService.exportPrint(input)),
    [runExport]
  );

  const buildExport = useCallback(
    (input: ExportInput) => {
      setIsExporting(true);
      setError(null);
      try {
        const pkg = reportExportService.buildExport(input);
        setRefreshKey((k) => k + 1);
        return pkg;
      } catch (e) {
        setError(e instanceof Error ? e.message : "Export failed.");
        return null;
      } finally {
        setIsExporting(false);
      }
    },
    []
  );

  return {
    isExporting,
    error,
    refreshKey,
    exportPdf,
    exportExcel,
    exportCsv,
    exportJson,
    exportPrint,
    buildExport,
  };
}
