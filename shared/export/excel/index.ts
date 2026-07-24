/**
 * Excel export module — architecture placeholder.
 * TODO: Implement workbook generation using a library (e.g. exceljs).
 */

export type ExcelExportOptions = {
  sheetName: string;
  includeHeaders: boolean;
  includeMetadata: boolean;
};

export type ExcelExportRequest = {
  title: string;
  data: Record<string, unknown>[];
  options: ExcelExportOptions;
};

/** TODO: Implement Excel export */
export function exportToExcel(request: ExcelExportRequest): never {
  void request;
  throw new Error("TODO: exportToExcel is not yet implemented.");
}
