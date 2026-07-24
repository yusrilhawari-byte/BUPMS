import type { OverallReadinessStatus } from "@/features/system-validation/types";

export const VALIDATION_STORAGE_KEY = "bupms-system-validation-v1";

export const VALIDATION_ROUTES = {
  hub: "/system-validation",
  detail: (validationId: string) => `/system-validation?id=${validationId}`,
} as const;

export const VALIDATION_PERMISSIONS = {
  read: "validation.read",
  run: "validation.run",
  manage: "validation.manage",
} as const;

export const VALIDATION_MODULE_NAMES = [
  "Authentication",
  "Master Data",
  "Engineering Variable Registry",
  "Collection Strategy",
  "Production Logsheet",
  "Observation",
  "Snapshot",
  "Execution",
  "Pipeline",
  "Operator Analysis",
  "Shift Report",
  "Approval",
] as const;

export type ValidationModuleName = (typeof VALIDATION_MODULE_NAMES)[number];

export const READINESS_THRESHOLDS = {
  productionReady: 100,
  ready: 90,
  partiallyReady: 50,
} as const;

export const OVERALL_STATUS_COLORS: Record<OverallReadinessStatus, string> = {
  "NOT READY": "bg-rose-100 text-rose-800 border-rose-200",
  "PARTIALLY READY": "bg-amber-100 text-amber-800 border-amber-200",
  READY: "bg-emerald-100 text-emerald-800 border-emerald-200",
  "PRODUCTION READY": "bg-teal-100 text-teal-800 border-teal-200",
};

export const MODULE_STATUS_COLORS = {
  pass: "bg-emerald-100 text-emerald-800 border-emerald-200",
  warn: "bg-amber-100 text-amber-800 border-amber-200",
  fail: "bg-rose-100 text-rose-800 border-rose-200",
} as const;

export const PRODUCT_READY_LABEL = "BUPMS v1.0 PRODUCT READY";
