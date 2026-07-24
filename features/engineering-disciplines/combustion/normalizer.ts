/**
 * Normalizes raw capability results into discipline format.
 */

import type { RawCombustionCapabilityResults } from "./capability-runner";
import type {
  CombustionCapabilityStatus,
  NormalizedCombustionCapability,
} from "./types";

function mapStatus(
  status: string
): CombustionCapabilityStatus {
  if (status === "healthy") return "healthy";
  return status as CombustionCapabilityStatus;
}

function deriveSignal(
  status: CombustionCapabilityStatus
): "degraded" | "improved" | "stable" | "unknown" {
  if (status === "warning" || status === "critical") return "degraded";
  if (status === "excellent") return "improved";
  if (status === "normal" || status === "healthy") return "stable";
  return "unknown";
}

export function normalizeCombustionCapabilities(
  raw: RawCombustionCapabilityResults
): NormalizedCombustionCapability[] {
  const { boilerEfficiency, specificGas, combustionEfficiency, excessAir, oxygen, carbonDioxide, carbonMonoxide, flueGasLoss, stackLoss, burnerPerformance } = raw;

  return [
    {
      capabilityId: boilerEfficiency.metadata.id,
      title: boilerEfficiency.metadata.title,
      metricValue: boilerEfficiency.calculation.efficiency,
      metricUnit: boilerEfficiency.metadata.unit,
      performanceScore: Math.round(boilerEfficiency.calculation.efficiency),
      status: mapStatus(boilerEfficiency.calculation.status),
      statusLabel: boilerEfficiency.calculation.statusLabel,
      direction: "higher-is-better",
      deviation: boilerEfficiency.calculation.deviation,
      signal: deriveSignal(mapStatus(boilerEfficiency.calculation.status)),
      observation: boilerEfficiency.evidence.observation,
      engineeringInterpretation: boilerEfficiency.evidence.engineeringMeaning,
      recommendation: boilerEfficiency.recommendation.recommendedAction,
      engineeringReference: boilerEfficiency.evidence.engineeringReference,
      confidence: boilerEfficiency.evidence.confidence,
    },
    {
      capabilityId: specificGas.metadata.id,
      title: specificGas.metadata.title,
      metricValue: specificGas.calculation.specificGasNm3PerTon,
      metricUnit: specificGas.metadata.unit,
      performanceScore: Math.round(specificGas.calculation.performanceIndex),
      status: mapStatus(specificGas.calculation.status),
      statusLabel: specificGas.calculation.statusLabel,
      direction: "lower-is-better",
      deviation: specificGas.calculation.deviationFromTarget,
      signal: deriveSignal(mapStatus(specificGas.calculation.status)),
      observation: specificGas.evidence.observation,
      engineeringInterpretation: specificGas.evidence.engineeringInterpretation,
      recommendation: specificGas.recommendation.recommendedAction,
      engineeringReference: specificGas.evidence.engineeringReference,
      confidence: specificGas.evidence.confidence,
    },
    {
      capabilityId: combustionEfficiency.metadata.id,
      title: combustionEfficiency.metadata.title,
      metricValue: combustionEfficiency.calculation.combustionEfficiency,
      metricUnit: combustionEfficiency.metadata.unit,
      performanceScore: combustionEfficiency.calculation.performanceScore,
      status: mapStatus(combustionEfficiency.calculation.status),
      statusLabel: combustionEfficiency.calculation.statusLabel,
      direction: "higher-is-better",
      deviation: combustionEfficiency.calculation.deviationFromTarget,
      signal: deriveSignal(mapStatus(combustionEfficiency.calculation.status)),
      observation: combustionEfficiency.evidence.observation,
      engineeringInterpretation: combustionEfficiency.evidence.engineeringInterpretation,
      recommendation: combustionEfficiency.recommendation.recommendedAction,
      engineeringReference: combustionEfficiency.evidence.engineeringReference,
      confidence: combustionEfficiency.evidence.confidence,
    },
    {
      capabilityId: excessAir.metadata.id,
      title: excessAir.metadata.title,
      metricValue: excessAir.calculation.excessAirPercent,
      metricUnit: excessAir.metadata.unit,
      performanceScore: excessAir.calculation.performanceScore,
      status: mapStatus(excessAir.calculation.status),
      statusLabel: excessAir.calculation.statusLabel,
      direction: "lower-is-better",
      deviation: excessAir.calculation.deviationFromTarget,
      signal: deriveSignal(mapStatus(excessAir.calculation.status)),
      observation: excessAir.evidence.observation,
      engineeringInterpretation: excessAir.evidence.engineeringInterpretation,
      recommendation: excessAir.recommendation.recommendedAction,
      engineeringReference: excessAir.evidence.engineeringReference,
      confidence: excessAir.evidence.confidence,
    },
    {
      capabilityId: oxygen.metadata.id,
      title: oxygen.metadata.title,
      metricValue: oxygen.calculation.o2Percent,
      metricUnit: oxygen.metadata.unit,
      performanceScore: oxygen.calculation.performanceScore,
      status: mapStatus(oxygen.calculation.status),
      statusLabel: oxygen.calculation.statusLabel,
      direction: "lower-is-better",
      deviation: oxygen.calculation.deviationFromTarget,
      signal: deriveSignal(mapStatus(oxygen.calculation.status)),
      observation: oxygen.evidence.observation,
      engineeringInterpretation: oxygen.evidence.engineeringInterpretation,
      recommendation: oxygen.recommendation.recommendedAction,
      engineeringReference: oxygen.evidence.engineeringReference,
      confidence: oxygen.evidence.confidence,
    },
    {
      capabilityId: carbonDioxide.metadata.id,
      title: carbonDioxide.metadata.title,
      metricValue: carbonDioxide.calculation.co2Percent,
      metricUnit: carbonDioxide.metadata.unit,
      performanceScore: carbonDioxide.calculation.performanceScore,
      status: mapStatus(carbonDioxide.calculation.status),
      statusLabel: carbonDioxide.calculation.statusLabel,
      direction: "higher-is-better",
      deviation: carbonDioxide.calculation.deviationFromTarget,
      signal: deriveSignal(mapStatus(carbonDioxide.calculation.status)),
      observation: carbonDioxide.evidence.observation,
      engineeringInterpretation: carbonDioxide.evidence.engineeringInterpretation,
      recommendation: carbonDioxide.recommendation.recommendedAction,
      engineeringReference: carbonDioxide.evidence.engineeringReference,
      confidence: carbonDioxide.evidence.confidence,
    },
    {
      capabilityId: carbonMonoxide.metadata.id,
      title: carbonMonoxide.metadata.title,
      metricValue: carbonMonoxide.calculation.coPpm,
      metricUnit: carbonMonoxide.metadata.unit,
      performanceScore: carbonMonoxide.calculation.performanceScore,
      status: mapStatus(carbonMonoxide.calculation.status),
      statusLabel: carbonMonoxide.calculation.statusLabel,
      direction: "lower-is-better",
      deviation: carbonMonoxide.calculation.deviationFromTarget,
      signal: deriveSignal(mapStatus(carbonMonoxide.calculation.status)),
      observation: carbonMonoxide.evidence.observation,
      engineeringInterpretation: carbonMonoxide.evidence.engineeringInterpretation,
      recommendation: carbonMonoxide.recommendation.recommendedAction,
      engineeringReference: carbonMonoxide.evidence.engineeringReference,
      confidence: carbonMonoxide.evidence.confidence,
    },
    {
      capabilityId: flueGasLoss.metadata.id,
      title: flueGasLoss.metadata.title,
      metricValue: flueGasLoss.calculation.flueGasLossPercent,
      metricUnit: flueGasLoss.metadata.unit,
      performanceScore: flueGasLoss.calculation.performanceScore,
      status: mapStatus(flueGasLoss.calculation.status),
      statusLabel: flueGasLoss.calculation.statusLabel,
      direction: "lower-is-better",
      deviation: flueGasLoss.calculation.deviationFromTarget,
      signal: deriveSignal(mapStatus(flueGasLoss.calculation.status)),
      observation: flueGasLoss.evidence.observation,
      engineeringInterpretation: flueGasLoss.evidence.engineeringInterpretation,
      recommendation: flueGasLoss.recommendation.recommendedAction,
      engineeringReference: flueGasLoss.evidence.engineeringReference,
      confidence: flueGasLoss.evidence.confidence,
    },
    {
      capabilityId: stackLoss.metadata.id,
      title: stackLoss.metadata.title,
      metricValue: stackLoss.calculation.stackLossPercent,
      metricUnit: stackLoss.metadata.unit,
      performanceScore: stackLoss.calculation.performanceScore,
      status: mapStatus(stackLoss.calculation.status),
      statusLabel: stackLoss.calculation.statusLabel,
      direction: "lower-is-better",
      deviation: stackLoss.calculation.deviationFromTarget,
      signal: deriveSignal(mapStatus(stackLoss.calculation.status)),
      observation: stackLoss.evidence.observation,
      engineeringInterpretation: stackLoss.evidence.engineeringInterpretation,
      recommendation: stackLoss.recommendation.recommendedAction,
      engineeringReference: stackLoss.evidence.engineeringReference,
      confidence: stackLoss.evidence.confidence,
    },
    {
      capabilityId: burnerPerformance.metadata.id,
      title: burnerPerformance.metadata.title,
      metricValue: burnerPerformance.calculation.burnerPerformanceIndex,
      metricUnit: burnerPerformance.metadata.unit,
      performanceScore: burnerPerformance.calculation.performanceScore,
      status: mapStatus(burnerPerformance.calculation.status),
      statusLabel: burnerPerformance.calculation.statusLabel,
      direction: "higher-is-better",
      deviation: burnerPerformance.calculation.deviationFromTarget,
      signal: deriveSignal(mapStatus(burnerPerformance.calculation.status)),
      observation: burnerPerformance.evidence.observation,
      engineeringInterpretation: burnerPerformance.evidence.engineeringInterpretation,
      recommendation: burnerPerformance.recommendation.recommendedAction,
      engineeringReference: burnerPerformance.evidence.engineeringReference,
      confidence: burnerPerformance.evidence.confidence,
    },
  ];
}
