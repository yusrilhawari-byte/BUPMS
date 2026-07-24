import type { ExecutiveStatusColor } from "@/features/executive-dashboard/types";

export const EXECUTIVE_STORAGE_KEY = "bupms-executive-dashboard-v1";

export const EXECUTIVE_ROUTES = {
  hub: "/executive-dashboard",
} as const;

export const EXECUTIVE_PERMISSIONS = {
  read: "executive.read",
} as const;

export const SCORECARD_IDS = {
  engineering: "engineering-score",
  operational: "operational-score",
  business: "business-score",
  energy: "energy-score",
  reliability: "reliability-score",
  safety: "safety-score",
  maintenance: "maintenance-score",
  digitalMaturity: "digital-maturity",
} as const;

export const STATUS_COLORS: Record<ExecutiveStatusColor, string> = {
  green: "bg-emerald-100 text-emerald-800 border-emerald-200",
  yellow: "bg-amber-100 text-amber-800 border-amber-200",
  orange: "bg-orange-100 text-orange-800 border-orange-200",
  red: "bg-rose-100 text-rose-800 border-rose-200",
  gray: "bg-slate-100 text-slate-600 border-slate-200",
};

export const HEALTH_THRESHOLDS = {
  green: 80,
  yellow: 65,
  orange: 50,
} as const;
