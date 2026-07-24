import { buildExportPackage } from "@/features/report-export/builders/export-package.builder";
import {
  serializeCsvPayload,
  serializeExcelPayload,
  serializeJsonPayload,
  serializePdfPayload,
} from "@/features/report-export/builders/export-payload.builder";
import { getExportStore } from "@/features/report-export/repositories";
import type {
  ExportInput,
  ExportPackage,
  ExportQuery,
  PdfExportPayload,
  ExcelExportPayload,
  CsvExportPayload,
  JsonExportPayload,
} from "@/features/report-export/types";
import { buildFileName, triggerBrowserDownload } from "@/features/report-export/utils";

class ReportExportService {
  private get repository() {
    return getExportStore().exports;
  }

  private persist() {
    getExportStore().persist();
  }

  buildExport(input: ExportInput): ExportPackage {
    const pkg = buildExportPackage(input);
    this.repository.create(pkg);
    this.persist();
    return pkg;
  }

  exportPDF(input: ExportInput): PdfExportPayload {
    const pkg = this.buildExport(input);
    const fileName = buildFileName(input.reportType, input.reportId, "pdf.txt");
    triggerBrowserDownload(serializePdfPayload(pkg.pdfPayload), fileName, "text/plain");
    return pkg.pdfPayload;
  }

  exportExcel(input: ExportInput): ExcelExportPayload {
    const pkg = this.buildExport(input);
    const fileName = buildFileName(input.reportType, input.reportId, "xls.txt");
    triggerBrowserDownload(serializeExcelPayload(pkg.excelPayload), fileName, "text/plain");
    return pkg.excelPayload;
  }

  exportCSV(input: ExportInput): CsvExportPayload {
    const pkg = this.buildExport(input);
    triggerBrowserDownload(
      serializeCsvPayload(pkg.csvPayload),
      pkg.csvPayload.fileName,
      "text/csv"
    );
    return pkg.csvPayload;
  }

  exportJSON(input: ExportInput): JsonExportPayload {
    const pkg = this.buildExport(input);
    const fileName = buildFileName(input.reportType, input.reportId, "json");
    triggerBrowserDownload(serializeJsonPayload(pkg.jsonPayload), fileName, "application/json");
    return pkg.jsonPayload;
  }

  exportPrint(input: ExportInput): ExportPackage["printPayload"] {
    const pkg = this.buildExport(input);
    if (typeof window !== "undefined") {
      const printWindow = window.open("", "_blank");
      if (printWindow) {
        printWindow.document.write(
          `<html><head><title>${pkg.printPayload.title}</title></head><body>${pkg.printPayload.html}</body></html>`
        );
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
      }
    }
    return pkg.printPayload;
  }

  listExports(query: ExportQuery = {}): ExportPackage[] {
    let items = this.repository.findAll();

    if (query.reportType && query.reportType !== "all") {
      items = items.filter((e) => e.reportType === query.reportType);
    }
    if (query.generatedBy) {
      items = items.filter((e) => e.generatedBy === query.generatedBy);
    }

    return items.sort(
      (a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime()
    );
  }

  findExport(exportId: string): ExportPackage | null {
    return this.repository.findById(exportId);
  }
}

export const reportExportService = new ReportExportService();
