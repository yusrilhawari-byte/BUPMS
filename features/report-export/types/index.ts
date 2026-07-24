export type ExportReportType =
  | "engineering-execution"
  | "operator-analysis"
  | "shift-report"
  | "engineering-approval"
  | "system-validation"
  | "live-dashboard";

export type ExportFormat = "pdf" | "excel" | "csv" | "json" | "print";

export type ExportStatus = "pending" | "ready" | "failed";

export type PdfExportPayload = {
  format: "pdf";
  title: string;
  subtitle: string;
  sections: Array<{ heading: string; rows: Array<{ label: string; value: string }> }>;
  generatedAt: string;
  metadata: Record<string, string>;
};

export type ExcelExportPayload = {
  format: "excel";
  workbookTitle: string;
  sheets: Array<{ name: string; headers: string[]; rows: string[][] }>;
  generatedAt: string;
  metadata: Record<string, string>;
};

export type CsvExportPayload = {
  format: "csv";
  fileName: string;
  headers: string[];
  rows: string[][];
  generatedAt: string;
  metadata: Record<string, string>;
};

export type JsonExportPayload = {
  format: "json";
  data: unknown;
  generatedAt: string;
  metadata: Record<string, string>;
};

export type PrintExportPayload = {
  format: "print";
  title: string;
  html: string;
  generatedAt: string;
  metadata: Record<string, string>;
};

export type ExportPackage = {
  id: string;
  exportId: string;
  reportType: ExportReportType;
  reportId: string;
  fileName: string;
  generatedAt: string;
  generatedBy: string;
  status: ExportStatus;
  pdfPayload: PdfExportPayload;
  excelPayload: ExcelExportPayload;
  csvPayload: CsvExportPayload;
  jsonPayload: JsonExportPayload;
  printPayload: PrintExportPayload;
};

export type ExportInput = {
  reportType: ExportReportType;
  reportId: string;
  generatedBy: string;
};

export type ExportQuery = {
  reportType?: ExportReportType | "all";
  generatedBy?: string;
};

export type ExportStoreSnapshot = {
  exports: ExportPackage[];
};

export type ResolvedReport = {
  reportType: ExportReportType;
  reportId: string;
  title: string;
  subtitle: string;
  data: unknown;
  metadata: Record<string, string>;
};
