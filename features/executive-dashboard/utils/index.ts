import { HEALTH_THRESHOLDS } from "@/features/executive-dashboard/constants";
import type { ExecutiveStatusColor } from "@/features/executive-dashboard/types";

export function nowIso(): string {
  return new Date().toISOString();
}

export function scoreToStatus(score: number): ExecutiveStatusColor {
  if (score >= HEALTH_THRESHOLDS.green) return "green";
  if (score >= HEALTH_THRESHOLDS.yellow) return "yellow";
  if (score >= HEALTH_THRESHOLDS.orange) return "orange";
  return "red";
}

export function formatCurrency(value: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}
