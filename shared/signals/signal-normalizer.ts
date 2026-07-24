/**
 * Signal Normalizer — converts EngineeringSignal to consumer-ready formats.
 * Future AI always consumes normalized signals.
 */

import type { EngineeringSignal, NormalizedCapabilityOutput } from "./types";
import type { SignalSeverity } from "./severity";

function mapSeverityToCapabilitySeverity(
  severity: SignalSeverity
): "low" | "medium" | "high" {
  if (severity === "critical" || severity === "high") return "high";
  if (severity === "medium") return "medium";
  return "low";
}

function mapSeverityToCapabilityStatus(
  severity: SignalSeverity
): "healthy" | "warning" | "critical" {
  if (severity === "critical" || severity === "high") return "critical";
  if (severity === "medium") return "warning";
  return "healthy";
}

function deriveCapabilitySignal(
  severity: SignalSeverity
): "degraded" | "improved" | "stable" | "unknown" {
  if (severity === "normal" || severity === "low") return "stable";
  if (severity === "medium" || severity === "high" || severity === "critical") {
    return "degraded";
  }
  return "unknown";
}

function deriveDirection(
  capabilityId: string
): "higher-is-better" | "lower-is-better" {
  const lowerIsBetter = ["specific-gas", "blowdown"];
  return lowerIsBetter.includes(capabilityId)
    ? "lower-is-better"
    : "higher-is-better";
}

export function normalizeSignalToCapability(
  signal: EngineeringSignal
): NormalizedCapabilityOutput {
  return {
    capabilityId: signal.capabilityId,
    title: signal.title,
    status: mapSeverityToCapabilityStatus(signal.severity),
    direction: deriveDirection(signal.capabilityId),
    metricValue: signal.currentValue,
    metricUnit: signal.unit,
    deviation: Math.abs(signal.deviation),
    signal: deriveCapabilitySignal(signal.severity),
    severity: mapSeverityToCapabilitySeverity(signal.severity),
    observation: signal.description,
    engineeringMeaning: signal.businessImpact,
    recommendation: signal.recommendedAction,
    possibleCauses: signal.correlationTags,
    engineeringReference: String(signal.metadata.engineeringReference ?? ""),
  };
}

export function normalizeSignalsToCapabilities(
  signals: EngineeringSignal[]
): NormalizedCapabilityOutput[] {
  return signals.map(normalizeSignalToCapability);
}

export function normalizeActiveSignals(
  signals: EngineeringSignal[]
): NormalizedCapabilityOutput[] {
  return normalizeSignalsToCapabilities(
    signals.filter((s) => s.status === "active")
  );
}

export function deriveImpactFromSignals(signals: EngineeringSignal[]): {
  additionalGasNm3PerH: number;
  steamTonPerH: number;
} {
  const gasSignal = signals.find((s) => s.capabilityId === "specific-gas");
  const steamFromMeta = gasSignal?.metadata.steamProduction;

  return {
    additionalGasNm3PerH: gasSignal
      ? Math.round(gasSignal.deviation * Number(steamFromMeta ?? 42.8))
      : 0,
    steamTonPerH: Number(steamFromMeta ?? 42.8),
  };
}
