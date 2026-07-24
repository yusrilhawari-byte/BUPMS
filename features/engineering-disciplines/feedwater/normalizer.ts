/**
 * Normalizes feedwater capability results.
 */

import type { RawFeedwaterCapabilityResults } from "./capability-runner";
import type { FeedwaterCapabilityStatus, NormalizedFeedwaterCapability } from "./types";

function deriveSignal(status: FeedwaterCapabilityStatus): "degraded" | "improved" | "stable" | "unknown" {
  if (status === "warning" || status === "critical" || status === "attention") return "degraded";
  if (status === "excellent") return "improved";
  if (status === "healthy") return "stable";
  return "unknown";
}

type CapResult = {
  metadata: { id: string; title: string; unit: string };
  calculation: { performanceScore: number; status: FeedwaterCapabilityStatus; statusLabel: string; deviationFromTarget: number; [key: string]: unknown };
  evidence: { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; recommendation: string; engineeringReference: string; confidence: number };
  recommendation: { recommendedAction?: string };
};

function normalizeOne(
  result: CapResult,
  metricKey: string,
  direction: "higher-is-better" | "lower-is-better"
): NormalizedFeedwaterCapability {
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

export function normalizeFeedwaterCapabilities(raw: RawFeedwaterCapabilityResults): NormalizedFeedwaterCapability[] {
  return [
    normalizeOne(raw.feedwaterPerformance, "performanceIndex", "higher-is-better"),
    normalizeOne(raw.feedwaterPump, "pumpPerformanceIndex", "higher-is-better"),
    normalizeOne(raw.deaeratorPerformance, "deaeratorPerformanceIndex", "higher-is-better"),
    normalizeOne(raw.economizerPerformance, "economizerPerformanceIndex", "higher-is-better"),
    normalizeOne(raw.feedwaterTemperature, "feedwaterTemperature", "higher-is-better"),
    normalizeOne(raw.feedwaterPressure, "pressureStabilityIndex", "higher-is-better"),
    normalizeOne(raw.condensateReturn, "condensateRecoveryRatio", "higher-is-better"),
    normalizeOne(raw.makeupWaterRatio, "makeupWaterRatio", "lower-is-better"),
  ];
}
