import type { DashboardStatusColor } from "@/features/live-dashboard/types";

export const DASHBOARD_STORAGE_KEY = "bupms-live-dashboard-v1";

export const DASHBOARD_ROUTES = {
  hub: "/dashboard",
} as const;

export const DASHBOARD_PERMISSIONS = {
  read: "dashboard.read",
} as const;

export const REFRESH_POLL_INTERVAL_MS = 5000;

export const WIDGET_IDS = {
  plantHealth: "plant-health",
  overallStatus: "overall-status",
  boilerStatus: "boiler-status",
  steamStatus: "steam-status",
  fuelStatus: "fuel-status",
  combustionStatus: "combustion-status",
  waterTreatmentStatus: "water-treatment-status",
  safetyStatus: "safety-status",
  currentShift: "current-shift",
  currentOperator: "current-operator",
  executionStatus: "execution-status",
  executionDuration: "execution-duration",
  pipelineSuccess: "pipeline-success",
  confidence: "confidence",
  topRecommendations: "top-recommendations",
  criticalAlarms: "critical-alarms",
  warnings: "warnings",
  currentRoute: "current-route",
  currentCheckpoint: "current-checkpoint",
  latestShiftReport: "latest-shift-report",
  latestApprovalStatus: "latest-approval-status",
  systemValidationStatus: "system-validation-status",
} as const;

export const STATUS_COLORS: Record<DashboardStatusColor, string> = {
  green: "bg-emerald-100 text-emerald-800 border-emerald-200",
  yellow: "bg-amber-100 text-amber-800 border-amber-200",
  orange: "bg-orange-100 text-orange-800 border-orange-200",
  red: "bg-rose-100 text-rose-800 border-rose-200",
  gray: "bg-slate-100 text-slate-600 border-slate-200",
};

export const HEALTH_TO_DASHBOARD_COLOR: Record<string, DashboardStatusColor> = {
  green: "green",
  yellow: "yellow",
  orange: "orange",
  red: "red",
};

export const OPERATIONAL_TO_DASHBOARD_COLOR: Record<string, DashboardStatusColor> = {
  normal: "green",
  attention: "yellow",
  warning: "orange",
  critical: "red",
};
