import type { ShiftReportStatus } from "@/features/shift-report/types";

export const SHIFT_REPORT_STORAGE_KEY = "bupms-shift-report-v1";

export const SHIFT_REPORT_ROUTES = {
  hub: "/shift-reports",
  detail: (reportId: string) => `/shift-reports?id=${reportId}`,
} as const;

export const SHIFT_REPORT_PERMISSIONS = {
  read: "shift-report.read",
  approve: "shift-report.approve",
  manage: "shift-report.manage",
} as const;

export const SHIFT_REPORT_STATUS_LABELS: Record<ShiftReportStatus, string> = {
  draft: "Draft",
  "pending-approval": "Pending Approval",
  approved: "Approved",
  rejected: "Rejected",
};

export const SHIFT_REPORT_STATUS_COLORS: Record<ShiftReportStatus, string> = {
  draft: "bg-slate-100 text-slate-700 border-slate-200",
  "pending-approval": "bg-amber-100 text-amber-800 border-amber-200",
  approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
  rejected: "bg-rose-100 text-rose-800 border-rose-200",
};

export const APPROVAL_STATUS_LABELS = {
  pending: "Awaiting Supervisor",
  approved: "Approved",
  rejected: "Rejected",
} as const;

export const EXPORT_FORMATS = ["pdf", "excel", "json"] as const;
