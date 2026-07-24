import type { HealthLevel, OperationalStatus } from "@/features/operator-analysis/types";

export const ANALYSIS_ROUTES = {
  hub: "/analysis",
  detail: (executionId: string) => `/analysis?execution=${executionId}`,
} as const;

export const ANALYSIS_PERMISSIONS = {
  read: "analysis.read",
} as const;

export const HEALTH_LEVEL_COLORS: Record<HealthLevel, string> = {
  green: "bg-emerald-500",
  yellow: "bg-amber-400",
  orange: "bg-orange-500",
  red: "bg-rose-600",
};

export const HEALTH_LEVEL_BG: Record<HealthLevel, string> = {
  green: "bg-emerald-50 border-emerald-200 text-emerald-900",
  yellow: "bg-amber-50 border-amber-200 text-amber-900",
  orange: "bg-orange-50 border-orange-200 text-orange-900",
  red: "bg-rose-50 border-rose-200 text-rose-900",
};

export const OPERATIONAL_STATUS_LABELS: Record<OperationalStatus, string> = {
  normal: "Normal",
  attention: "Needs Attention",
  warning: "Warning",
  critical: "Critical",
};

export const DOMAIN_LABELS: Record<string, string> = {
  boiler: "Boiler",
  steam: "Steam",
  combustion: "Combustion",
  fuel: "Fuel",
  water: "Water Treatment",
  safety: "Safety",
};

export const PRIORITY_ORDER = ["CRITICAL", "HIGH", "MEDIUM", "LOW"] as const;

export const TREND_LABELS = {
  efficiency: "Efficiency Trend",
  steam: "Steam Trend",
  fuel: "Fuel Trend",
  pressure: "Pressure Trend",
  temperature: "Temperature Trend",
} as const;
