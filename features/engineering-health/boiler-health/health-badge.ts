/**
 * Health badge data builder.
 */

import { deriveHealthGrade, deriveHealthStatus } from "./scoring";
import type { BoilerHealthStatus, HealthBadgeData, HealthGrade } from "./types";

const STATUS_LABELS: Record<BoilerHealthStatus, string> = {
  excellent: "Excellent",
  healthy: "Healthy",
  attention: "Attention",
  warning: "Warning",
  critical: "Critical",
};

export function buildHealthBadge(score: number): HealthBadgeData {
  const grade = deriveHealthGrade(score);
  const status = deriveHealthStatus(score);

  return {
    grade,
    status,
    statusLabel: STATUS_LABELS[status],
    score,
  };
}

export function formatHealthBadgeLabel(badge: HealthBadgeData): string {
  return `Grade ${badge.grade} · ${badge.statusLabel}`;
}

export function mapHealthStatusToUiStatus(
  status: BoilerHealthStatus
): "healthy" | "warning" | "critical" | "neutral" {
  if (status === "critical") return "critical";
  if (status === "warning" || status === "attention") return "warning";
  return "healthy";
}

export function mapHealthGradeToCategory(grade: HealthGrade): string {
  if (grade === "A+" || grade === "A") return "Excellent Performance";
  if (grade === "B") return "Good Performance";
  if (grade === "C") return "Requires Attention";
  if (grade === "D") return "Below Target";
  return "Critical — Immediate Action";
}
