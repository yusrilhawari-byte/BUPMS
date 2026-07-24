/**
 * Normalizes steam capability results.
 */

import type { RawSteamCapabilityResults } from "./capability-runner";
import type { NormalizedSteamCapability, SteamCapabilityStatus } from "./types";

function deriveSignal(status: SteamCapabilityStatus): "degraded" | "improved" | "stable" | "unknown" {
  if (status === "warning" || status === "critical" || status === "attention") return "degraded";
  if (status === "excellent") return "improved";
  if (status === "healthy") return "stable";
  return "unknown";
}

type CapResult = {
  metadata: { id: string; title: string; unit: string };
  calculation: { performanceScore: number; status: SteamCapabilityStatus; statusLabel: string; deviationFromTarget: number; [key: string]: unknown };
  evidence: { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; recommendation: string; engineeringReference: string; confidence: number };
};

function normalizeOne(
  result: CapResult,
  metricKey: string,
  direction: "higher-is-better" | "lower-is-better"
): NormalizedSteamCapability {
  const status = result.calculation.status;
  return {
    capabilityId: result.metadata.id,
    title: result.metadata.title,
    metricValue: result.calculation[metricKey] as number,
    metricUnit: result.metadata.unit,
    performanceScore: result.calculation.performanceScore,
    status,
    statusLabel: result.calculation.statusLabel,
    direction,
    deviation: result.calculation.deviationFromTarget,
    signal: deriveSignal(status),
    observation: result.evidence.observation,
    engineeringInterpretation: result.evidence.engineeringMeaning,
    possibleRootCause: result.evidence.possibleRootCause,
    operationalImpact: result.evidence.operationalImpact,
    recommendation: result.evidence.recommendation,
    engineeringReference: result.evidence.engineeringReference,
    confidence: result.evidence.confidence,
  };
}

export function normalizeSteamCapabilities(raw: RawSteamCapabilityResults): NormalizedSteamCapability[] {
  return [
    normalizeOne(raw.steamProduction, "steamProductionIndex", "higher-is-better"),
    normalizeOne(raw.steamPressure, "pressureStabilityIndex", "higher-is-better"),
    normalizeOne(raw.steamTemperature, "temperatureStabilityIndex", "higher-is-better"),
    normalizeOne(raw.steamQuality, "steamQualityIndex", "higher-is-better"),
    normalizeOne(raw.steamHeader, "headerPerformanceIndex", "higher-is-better"),
    normalizeOne(raw.steamDistribution, "distributionIndex", "higher-is-better"),
    normalizeOne(raw.steamDemand, "demandMatchingIndex", "higher-is-better"),
    normalizeOne(raw.flashTankPerformance, "flashRecoveryIndex", "higher-is-better"),
  ];
}
