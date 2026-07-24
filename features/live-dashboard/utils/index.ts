import type { DashboardStatusColor } from "@/features/live-dashboard/types";
import {
  HEALTH_TO_DASHBOARD_COLOR,
  OPERATIONAL_TO_DASHBOARD_COLOR,
} from "@/features/live-dashboard/constants";

export function nowIso(): string {
  return new Date().toISOString();
}

export function mapHealthLevel(level: string): DashboardStatusColor {
  return HEALTH_TO_DASHBOARD_COLOR[level] ?? "gray";
}

export function mapOperationalStatus(status: string): DashboardStatusColor {
  return OPERATIONAL_TO_DASHBOARD_COLOR[status] ?? "gray";
}

export function formatDuration(ms: number): string {
  if (ms <= 0) return "—";
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
  return `${Math.floor(ms / 60000)}m ${Math.round((ms % 60000) / 1000)}s`;
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}
