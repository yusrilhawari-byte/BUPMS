/**
 * Normalizes water treatment capability results.
 */

import type { RawWaterTreatmentCapabilityResults } from "./capability-runner";
import type {
  NormalizedWaterTreatmentCapability,
  WaterTreatmentCapabilityStatus,
} from "./types";

function deriveSignal(
  status: WaterTreatmentCapabilityStatus
): "degraded" | "improved" | "stable" | "unknown" {
  if (status === "warning" || status === "critical" || status === "attention") {
    return "degraded";
  }
  if (status === "excellent") return "improved";
  if (status === "healthy") return "stable";
  return "unknown";
}

type CapResult = {
  metadata: { id: string; title: string; unit: string };
  calculation: {
    performanceScore: number;
    status: WaterTreatmentCapabilityStatus;
    statusLabel: string;
    deviationFromTarget: number;
    [key: string]: unknown;
  };
  evidence: {
    observation: string;
    engineeringMeaning: string;
    possibleRootCause: string;
    operationalImpact: string;
    recommendation: string;
    engineeringReference: string;
    confidence: number;
  };
};

function normalizeOne(
  result: CapResult,
  metricKey: string,
  direction: "higher-is-better" | "lower-is-better"
): NormalizedWaterTreatmentCapability {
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

export function normalizeWaterTreatmentCapabilities(
  raw: RawWaterTreatmentCapabilityResults
): NormalizedWaterTreatmentCapability[] {
  return [
    normalizeOne(raw.softenerPerformance, "softenerPerformanceIndex", "higher-is-better"),
    normalizeOne(raw.resinHealth, "resinHealthIndex", "higher-is-better"),
    normalizeOne(raw.waterHardness, "waterHardnessIndex", "higher-is-better"),
    normalizeOne(
      raw.conductivityManagement,
      "conductivityManagementIndex",
      "higher-is-better"
    ),
    normalizeOne(raw.phManagement, "phManagementIndex", "higher-is-better"),
    normalizeOne(raw.chemicalDosing, "chemicalDosingIndex", "higher-is-better"),
    normalizeOne(
      raw.blowdownOptimization,
      "blowdownOptimizationIndex",
      "higher-is-better"
    ),
    normalizeOne(raw.cyclesOfConcentration, "cyclesIndex", "higher-is-better"),
    normalizeOne(
      raw.deaeratorWaterQuality,
      "deaeratorWaterQualityIndex",
      "higher-is-better"
    ),
    normalizeOne(
      raw.overallWaterTreatment,
      "overallWaterTreatmentIndex",
      "higher-is-better"
    ),
  ];
}
