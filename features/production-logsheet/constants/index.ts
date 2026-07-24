import type { MissionStatus, InspectionItemStatus } from "@/features/production-logsheet/types";

export const LOGSHEET_STORAGE_KEY = "bupms-production-logsheet-v3";

export const LOGSHEET_ROUTES = {
  hub: "/logsheet",
  mission: (id: string) => `/logsheet?mission=${id}`,
} as const;

export const LOGSHEET_PERMISSIONS = {
  read: "logsheet.read",
  execute: "logsheet.execute",
  manage: "logsheet.manage",
} as const;

export const MISSION_STATUS_LABELS: Record<MissionStatus, string> = {
  pending: "Pending",
  "in-progress": "In Progress",
  completed: "Completed",
  overdue: "Overdue",
  skipped: "Skipped",
  cancelled: "Cancelled",
};

export const ITEM_STATUS_LABELS: Record<InspectionItemStatus, string> = {
  pending: "Pending",
  completed: "Completed",
  skipped: "Skipped",
  overdue: "Overdue",
};

export const MISSION_STATUS_COLORS: Record<MissionStatus, string> = {
  pending: "bg-slate-100 text-slate-700 border-slate-200",
  "in-progress": "bg-blue-100 text-blue-700 border-blue-200",
  completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  overdue: "bg-rose-100 text-rose-700 border-rose-200",
  skipped: "bg-amber-100 text-amber-700 border-amber-200",
  cancelled: "bg-gray-100 text-gray-500 border-gray-200",
};

export const ITEM_STATUS_COLORS: Record<InspectionItemStatus, string> = {
  pending: "bg-slate-100 text-slate-700 border-slate-200",
  completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  skipped: "bg-amber-100 text-amber-700 border-amber-200",
  overdue: "bg-rose-100 text-rose-700 border-rose-200",
};

/** @deprecated Use engineering-observation evidence policy (observation classification). */
export const EVIDENCE_REQUIRED_METHODS = new Set([
  "manual",
  "laboratory",
]);

export * from "./route-order";
