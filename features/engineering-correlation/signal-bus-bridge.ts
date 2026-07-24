/**
 * Signal Bus bridge — connects capabilities, Signal Bus, and Correlation Engine.
 */

import type { BoilerEfficiencyCapabilityResult } from "@/features/engineering-capabilities/boiler-efficiency";
import { runBoilerEfficiencyCapability } from "@/features/engineering-capabilities/boiler-efficiency";
import type { SpecificGasCapabilityResult } from "@/features/engineering-capabilities/specific-gas";
import { runSpecificGasCapability } from "@/features/engineering-capabilities/specific-gas";
import {
  mapCorrelationToRecommendation,
  runEngineeringCorrelationFromSignals,
  type EngineeringCorrelationResult,
} from "@/features/engineering-correlation";
import type { IRecommendation } from "@/shared/interfaces";
import type { SignalBuilderInput } from "@/shared/signals/signal-builder";
import {
  publishSignals,
  publishCorrelationSignals,
  type EngineeringSignal,
} from "@/shared/signals";

export type SignalBusPublishInput = {
  boilerEfficiency?: BoilerEfficiencyCapabilityResult;
  specificGas?: SpecificGasCapabilityResult;
  equipmentId?: string;
  timestamp?: string;
};

export type SignalBusPipelineResult = {
  signals: EngineeringSignal[];
  correlation: EngineeringCorrelationResult;
  correlationSignals: EngineeringSignal[];
  recommendation: IRecommendation;
};

function mapBoilerEfficiencySeverity(
  status: string
): "normal" | "low" | "medium" | "high" | "critical" {
  if (status === "critical") return "critical";
  if (status === "warning") return "medium";
  return "normal";
}

function mapSpecificGasSeverity(
  status: string
): "normal" | "low" | "medium" | "high" | "critical" {
  if (status === "critical") return "critical";
  if (status === "warning") return "medium";
  if (status === "normal" || status === "excellent") return "normal";
  return "medium";
}

function buildBoilerEfficiencySignalInput(
  result: BoilerEfficiencyCapabilityResult,
  equipmentId: string,
  timestamp: string
): SignalBuilderInput {
  const { metadata, calculation, evidence, recommendation } = result;

  return {
    equipmentId,
    capabilityId: metadata.id,
    signalCode: "boiler-efficiency-low",
    title: "Boiler Efficiency Below Target",
    description: evidence.observation,
    severity: mapBoilerEfficiencySeverity(calculation.status),
    confidence: evidence.confidence,
    status: calculation.status === "healthy" ? "cleared" : "active",
    currentValue: calculation.efficiency,
    targetValue: 88,
    deviation: calculation.differenceFromTarget,
    unit: metadata.unit,
    timestamp,
    businessImpact: evidence.businessImpact,
    recommendedAction: recommendation.recommendedAction,
    correlationTags: ["efficiency", "combustion", "gas"],
    metadata: {
      engineeringReference: evidence.engineeringReference,
      performanceIndex: calculation.efficiency,
      statusLabel: calculation.statusLabel,
    },
  };
}

function buildSpecificGasSignalInput(
  result: SpecificGasCapabilityResult,
  equipmentId: string,
  timestamp: string
): SignalBuilderInput {
  const { metadata, calculation, evidence, recommendation, variables } = result;

  return {
    equipmentId,
    capabilityId: metadata.id,
    signalCode: "specific-gas-high",
    title: "Specific Gas Consumption Above Target",
    description: evidence.observation,
    severity: mapSpecificGasSeverity(calculation.status),
    confidence: evidence.confidence,
    status:
      calculation.status === "excellent" || calculation.status === "normal"
        ? "cleared"
        : "active",
    currentValue: calculation.specificGasNm3PerTon,
    targetValue: 83,
    deviation: calculation.deviationFromTarget,
    unit: metadata.unit,
    timestamp,
    businessImpact: evidence.businessImpact,
    recommendedAction: recommendation.recommendedAction,
    correlationTags: ["gas", "efficiency", "combustion"],
    metadata: {
      engineeringReference: evidence.engineeringReference,
      steamProduction: variables.steamProduction.value,
      performanceIndex: calculation.performanceIndex,
      statusLabel: calculation.statusLabel,
    },
  };
}

export function runSignalBusPipeline(
  input?: SignalBusPublishInput
): SignalBusPipelineResult {
  const boilerEfficiency =
    input?.boilerEfficiency ?? runBoilerEfficiencyCapability();
  const specificGas = input?.specificGas ?? runSpecificGasCapability();
  const equipmentId = input?.equipmentId ?? "BLR-B-002";
  const timestamp = input?.timestamp ?? "11 Jul 2026, 17:45";

  const signalInputs: SignalBuilderInput[] = [
    buildBoilerEfficiencySignalInput(boilerEfficiency, equipmentId, timestamp),
    buildSpecificGasSignalInput(specificGas, equipmentId, timestamp),
  ];

  const signals = publishSignals({ signalInputs, equipmentId, timestamp });
  const correlation = runEngineeringCorrelationFromSignals(signals);

  const correlationSignals = publishCorrelationSignals({
    equipmentId,
    timestamp,
    strongCorrelations: correlation.correlationSummary.strongCorrelations,
    summary: correlation.correlationSummary.summary,
    mostProbableCause: correlation.correlationSummary.mostProbableCause,
    confidence: correlation.confidence.score,
    priorityLevel: correlation.priority.level,
    businessImpactSummary: correlation.businessImpact.summary,
    recommendation: correlation.recommendation.recommendation,
  });

  return {
    signals: [...signals, ...correlationSignals],
    correlation,
    correlationSignals,
    recommendation: mapCorrelationToRecommendation(correlation),
  };
}
