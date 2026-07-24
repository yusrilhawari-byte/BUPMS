import type { ExportFormat, ExportReportType } from "@/features/report-export/types";

export const EXPORT_STORAGE_KEY = "bupms-report-export-v1";

export const EXPORT_ROUTES = {
  hub: "/reports/export",
} as const;

export const EXPORT_PERMISSIONS = {
  read: "export.read",
  create: "export.create",
} as const;

export const REPORT_TYPE_LABELS: Record<ExportReportType, string> = {
  "engineering-execution": "Engineering Execution",
  "operator-analysis": "Operator Analysis",
  "shift-report": "Engineering Shift Report",
  "engineering-approval": "Engineering Approval",
  "system-validation": "System Validation",
  "live-dashboard": "Live Dashboard",
};

export const EXPORT_FORMAT_LABELS: Record<ExportFormat, string> = {
  pdf: "PDF",
  excel: "Excel",
  csv: "CSV",
  json: "JSON",
  print: "Print",
};

export const SUPPORTED_REPORT_TYPES: ExportReportType[] = [
  "engineering-execution",
  "operator-analysis",
  "shift-report",
  "engineering-approval",
  "system-validation",
  "live-dashboard",
];

export const SUPPORTED_FORMATS: ExportFormat[] = ["pdf", "excel", "csv", "json", "print"];
