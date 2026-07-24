import {
  buildCsvPayload,
  buildExcelPayload,
  buildJsonPayload,
  buildPdfPayload,
  buildPrintPayload,
} from "@/features/report-export/builders/export-payload.builder";
import { resolveReport } from "@/features/report-export/collectors/report-resolver";
import type { ExportInput, ExportPackage } from "@/features/report-export/types";
import { buildFileName, nowIso } from "@/features/report-export/utils";
import { generateId } from "@/lib/core/utils/id";

export function buildExportPackage(input: ExportInput): ExportPackage {
  const resolved = resolveReport(input);
  const exportId = generateId("export");
  const generatedAt = nowIso();

  const pdfPayload = buildPdfPayload(resolved);
  const excelPayload = buildExcelPayload(resolved);
  const csvPayload = buildCsvPayload(resolved);
  const jsonPayload = buildJsonPayload(resolved);
  const printPayload = buildPrintPayload(resolved);

  return {
    id: exportId,
    exportId,
    reportType: input.reportType,
    reportId: resolved.reportId,
    fileName: buildFileName(input.reportType, resolved.reportId, "json"),
    generatedAt,
    generatedBy: input.generatedBy,
    status: "ready",
    pdfPayload,
    excelPayload,
    csvPayload,
    jsonPayload,
    printPayload,
  };
}
