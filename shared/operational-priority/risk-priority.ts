/**
 * Risk priority derivation from engineering outputs.
 */

import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type { EngineeringSignal } from "@/shared/signals";
import type { RootCauseReasoningResult } from "../root-cause-reasoning";
import type {
  NormalizedOperationalContext,
  OperationalRiskLevel,
  OperationalStatus,
} from "./types";
import { HEALTH_STATUS_SCORES } from "./registry";

const SEVERITY_TO_RISK: Record<string, OperationalRiskLevel> = {
  critical: "critical",
  high: "high",
  medium: "medium",
  low: "low",
  informational: "low",
};

export function deriveRiskFromSeverity(
  severity: string
): OperationalRiskLevel {
  return SEVERITY_TO_RISK[severity] ?? "medium";
}

export function deriveRiskFromHealth(
  boilerHealth: BoilerHealthResult
): OperationalRiskLevel {
  const status = boilerHealth.healthStatus;
  if (status === "critical") return "critical";
  if (status === "warning") return "high";
  if (status === "attention") return "medium";
  return "low";
}

export function deriveRiskFromSignals(
  signals: EngineeringSignal[]
): OperationalRiskLevel {
  const severities = signals.map((s) => s.severity);
  if (severities.includes("critical")) return "critical";
  if (severities.includes("high")) return "high";
  if (severities.includes("medium")) return "medium";
  return "low";
}

export function deriveOperationalStatus(
  boilerHealth: BoilerHealthResult,
  topRiskLevel: OperationalRiskLevel,
  hasP1: boolean
): OperationalStatus {
  if (
    boilerHealth.healthStatus === "critical" ||
    (hasP1 && topRiskLevel === "critical")
  ) {
    return "CRITICAL";
  }
  if (
    boilerHealth.healthStatus === "warning" ||
    topRiskLevel === "critical" ||
    topRiskLevel === "high"
  ) {
    return "HIGH RISK";
  }
  if (boilerHealth.healthStatus === "attention") {
    return "ATTENTION";
  }
  return "NORMAL";
}

export function collectRisks(
  boilerHealth: BoilerHealthResult,
  rootCause?: RootCauseReasoningResult,
  signals?: EngineeringSignal[]
): OperationalRiskLevel {
  const healthRisk = deriveRiskFromHealth(boilerHealth);
  const boilerRisk = deriveRiskFromSeverity(boilerHealth.highestRisk.level);
  const signalRisk = signals ? deriveRiskFromSignals(signals) : "low";
  const rootCauseRisk =
    rootCause && rootCause.confidenceLevel === "high"
      ? "high"
      : rootCause && rootCause.confidenceLevel === "very-high"
        ? "critical"
        : "medium";

  const order: OperationalRiskLevel[] = [
    "low",
    "medium",
    "high",
    "critical",
  ];
  const risks: OperationalRiskLevel[] = [
    healthRisk,
    boilerRisk,
    signalRisk,
    rootCauseRisk,
  ];
  const sorted = [...risks].sort(
    (a, b) => order.indexOf(b) - order.indexOf(a)
  );
  return sorted[0] ?? "low";
}

export function buildRiskReason(
  context: NormalizedOperationalContext,
  riskLevel: OperationalRiskLevel
): string {
  return [
    `Risk level: ${riskLevel}.`,
    `Health: ${context.healthStatus} (${context.healthScore}).`,
    context.trendDirection !== "stable"
      ? `Trend: ${context.trendDirection} (${context.trendDeltaPercent}%).`
      : null,
    context.rootCause !== "none"
      ? `Root cause: ${context.rootCause}.`
      : null,
  ]
    .filter(Boolean)
    .join(" ");
}
