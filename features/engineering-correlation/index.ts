/**
 * Engineering Correlation Engine v1 — Intelligence Layer
 *
 * Consumes Engineering Capability outputs. Does NOT perform calculations.
 */

import type { BoilerEfficiencyCapabilityResult } from "@/features/engineering-capabilities/boiler-efficiency";
import { runBoilerEfficiencyCapability } from "@/features/engineering-capabilities/boiler-efficiency";
import type { SpecificGasCapabilityResult } from "@/features/engineering-capabilities/specific-gas";
import { runSpecificGasCapability } from "@/features/engineering-capabilities/specific-gas";
import type { IRecommendation } from "@/shared/interfaces";
import type { EngineeringSignal } from "@/shared/signals";
import {
  deriveImpactFromSignals,
  normalizeActiveSignals,
} from "@/shared/signals";

import { calculateConfidence } from "./confidence-engine";
import {
  buildCorrelationSummary,
  buildEngineeringFindings,
} from "./correlation-builder";
import { evaluateCorrelations } from "./correlation-engine";
import { buildCorrelationEvidence } from "./evidence-builder";
import {
  buildImpactInputFromCapabilities,
  calculateBusinessImpact,
  deriveImpactSeverity,
} from "./impact-engine";
import { calculatePriority } from "./priority-engine";
import { buildEngineeringRecommendation } from "./recommendation-builder";
import type {
  CapabilityResult,
  CapabilitySeverity,
  CapabilitySignal,
  EngineeringCorrelationResult,
} from "./types";

export type EngineeringCorrelationInput = {
  boilerEfficiency?: BoilerEfficiencyCapabilityResult;
  specificGas?: SpecificGasCapabilityResult;
};

function mapSeverity(severity: string): CapabilitySeverity {
  if (severity === "high") return "high";
  if (severity === "medium") return "medium";
  return "low";
}

function deriveSignal(
  status: string,
  direction: "higher-is-better" | "lower-is-better"
): CapabilitySignal {
  if (status === "healthy" || status === "excellent" || status === "normal") {
    return "stable";
  }
  if (status === "warning" || status === "critical") {
    return "degraded";
  }
  void direction;
  return "unknown";
}

export function normalizeBoilerEfficiency(
  result: BoilerEfficiencyCapabilityResult
): CapabilityResult {
  const { metadata, calculation, evidence, recommendation } = result;

  return {
    capabilityId: metadata.id,
    title: metadata.title,
    status: calculation.status,
    direction: "higher-is-better",
    metricValue: calculation.efficiency,
    metricUnit: metadata.unit,
    deviation: calculation.deviation,
    signal: deriveSignal(calculation.status, "higher-is-better"),
    severity: mapSeverity(recommendation.severity),
    observation: evidence.observation,
    engineeringMeaning: evidence.engineeringMeaning,
    recommendation: recommendation.recommendedAction,
    possibleCauses: recommendation.possibleCauses,
    engineeringReference: evidence.engineeringReference,
  };
}

export function normalizeSpecificGas(
  result: SpecificGasCapabilityResult
): CapabilityResult {
  const { metadata, calculation, evidence, recommendation } = result;

  const status =
    calculation.status === "excellent" || calculation.status === "normal"
      ? "healthy"
      : calculation.status === "warning"
        ? "warning"
        : "critical";

  return {
    capabilityId: metadata.id,
    title: metadata.title,
    status,
    direction: "lower-is-better",
    metricValue: calculation.specificGasNm3PerTon,
    metricUnit: metadata.unit,
    deviation: calculation.deviationFromTarget,
    signal: deriveSignal(calculation.status, "lower-is-better"),
    severity: mapSeverity(recommendation.severity),
    observation: evidence.observation,
    engineeringMeaning: evidence.engineeringInterpretation,
    recommendation: recommendation.recommendedAction,
    possibleCauses: recommendation.possibleRootCauses,
    engineeringReference: evidence.engineeringReference,
  };
}

function resolveCapabilities(
  input?: EngineeringCorrelationInput
): CapabilityResult[] {
  const capabilities: CapabilityResult[] = [];

  const boilerEfficiency =
    input?.boilerEfficiency ?? runBoilerEfficiencyCapability();
  const specificGas = input?.specificGas ?? runSpecificGasCapability();

  capabilities.push(normalizeBoilerEfficiency(boilerEfficiency));
  capabilities.push(normalizeSpecificGas(specificGas));

  return capabilities;
}

function executeCorrelationPipeline(
  capabilities: CapabilityResult[],
  impactContext?: { additionalGasNm3PerH: number; steamTonPerH: number }
): EngineeringCorrelationResult {
  const correlations = evaluateCorrelations(capabilities);
  const confidence = calculateConfidence(capabilities, correlations);
  const findings = buildEngineeringFindings(capabilities, correlations);
  const correlationSummary = buildCorrelationSummary(
    capabilities,
    correlations
  );

  const additionalGasNm3PerH = impactContext?.additionalGasNm3PerH ?? 0;
  const steamTonPerH = impactContext?.steamTonPerH ?? 42.8;

  const impactInput = buildImpactInputFromCapabilities(
    additionalGasNm3PerH,
    steamTonPerH
  );
  const preliminaryImpact = calculateBusinessImpact(impactInput, "Moderate");
  const severityLabel = deriveImpactSeverity(preliminaryImpact.dailyCost);
  const businessImpact = calculateBusinessImpact(impactInput, severityLabel);

  const priority = calculatePriority(
    capabilities,
    confidence,
    businessImpact
  );

  const recommendation = buildEngineeringRecommendation(
    capabilities,
    correlations,
    correlationSummary,
    confidence,
    priority,
    businessImpact
  );

  const evidence = buildCorrelationEvidence(
    capabilities,
    correlations,
    correlationSummary,
    confidence,
    businessImpact,
    recommendation
  );

  return {
    capabilities,
    correlations,
    confidence,
    priority,
    businessImpact,
    recommendation,
    evidence,
    findings,
    correlationSummary,
  };
}

/**
 * Signal Bus entry point — consumes EngineeringSignals instead of capability objects.
 */
export function runEngineeringCorrelationFromSignals(
  signals: EngineeringSignal[]
): EngineeringCorrelationResult {
  const capabilitySignals = signals.filter(
    (s) =>
      s.capabilityId !== "engineering-correlation" && s.capabilityId !== "system"
  );
  const capabilities = normalizeActiveSignals(
    capabilitySignals
  ) as CapabilityResult[];
  const impactContext = deriveImpactFromSignals(capabilitySignals);

  return executeCorrelationPipeline(capabilities, impactContext);
}

export function runEngineeringCorrelationEngine(
  input?: EngineeringCorrelationInput
): EngineeringCorrelationResult {
  const capabilities = resolveCapabilities(input);

  const specificGas = input?.specificGas ?? runSpecificGasCapability();
  const additionalGasNm3PerH = Math.round(
    specificGas.calculation.deviationFromTarget *
      specificGas.variables.steamProduction.value
  );

  return executeCorrelationPipeline(capabilities, {
    additionalGasNm3PerH,
    steamTonPerH: specificGas.variables.steamProduction.value,
  });
}

/** Maps correlation output to Mission Control IRecommendation contract. */
export function mapCorrelationToRecommendation(
  result: EngineeringCorrelationResult
): IRecommendation {
  return {
    observation: result.evidence.observation,
    possibleRootCause: result.evidence.mostProbableCause,
    confidenceScore: result.confidence.score,
    recommendedAction: result.recommendation.recommendation,
  };
}

export type { EngineeringCorrelationResult } from "./types";
export { CAPABILITY_REGISTRY, getRelatedCapabilities } from "./registry";
export { CORRELATION_RULES } from "./correlation-rules";
export { evaluateCorrelations } from "./correlation-engine";
export { calculateConfidence } from "./confidence-engine";
export { calculatePriority } from "./priority-engine";
export {
  calculateBusinessImpact,
  deriveImpactSeverity,
} from "./impact-engine";
export {
  buildEngineeringFindings,
  buildCorrelationSummary,
} from "./correlation-builder";
export { buildEngineeringRecommendation } from "./recommendation-builder";
export { buildCorrelationEvidence } from "./evidence-builder";
export { mapCorrelationToDrawerEvidence } from "./map-to-drawer-evidence";
export { runSignalBusPipeline } from "./signal-bus-bridge";
export type { SignalBusPipelineResult } from "./signal-bus-bridge";
