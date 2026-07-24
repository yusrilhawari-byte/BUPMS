/**
 * Executive status derivation — registry driven only.
 */

import { resolveExecutiveStatus } from "./registry";
import type {
  ExecutiveStatus,
  NormalizedExecutiveContext,
  OperationalReadiness,
} from "./types";

export function deriveExecutiveStatus(
  context: NormalizedExecutiveContext
): { status: ExecutiveStatus; ruleId: string } {
  return resolveExecutiveStatus(
    context.operationalStatus,
    context.healthStatus,
    context.trendDirection,
    context.forecastStatus
  );
}

export function buildOperationalReadiness(
  context: NormalizedExecutiveContext,
  executiveStatus: ExecutiveStatus
): OperationalReadiness {
  const requiresImmediateAction =
    executiveStatus === "CRITICAL" || executiveStatus === "HIGH RISK";
  const requiresAttention =
    requiresImmediateAction ||
    executiveStatus === "WARNING" ||
    executiveStatus === "ATTENTION";

  return {
    status: executiveStatus,
    operationalStatus: context.operationalStatus,
    opportunityStatus: context.opportunityStatus,
    healthScore: context.healthScore,
    healthStatus: context.healthStatus,
    readyForOperation: !requiresImmediateAction,
    requiresAttention,
    requiresImmediateAction,
  };
}

export function mapHealthStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    excellent: "Excellent",
    healthy: "Healthy",
    attention: "Attention Required",
    warning: "Warning",
    critical: "Critical",
  };
  return labels[status] ?? status;
}

export function mapTrendLabel(direction: string, label: string): string {
  if (label && label !== "unknown") return label;
  const labels: Record<string, string> = {
    improving: "improving trend",
    stable: "stable trend",
    declining: "declining trend",
    "rapid-decline": "rapid decline",
    recovered: "recovery trend",
    unknown: "unknown trend",
  };
  return labels[direction] ?? direction;
}
