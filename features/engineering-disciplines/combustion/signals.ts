/**
 * Combustion discipline signal publishing.
 * Uses Signal Bus builder — does not modify Signal Bus engine.
 */

import { buildEngineeringSignals } from "@/shared/signals";
import type { EngineeringSignal } from "@/shared/signals";
import type { SignalBuilderInput } from "@/shared/signals/signal-builder";

import { COMBUSTION_SIGNAL_DEFINITIONS } from "./registry";
import type {
  CombustionCorrelationTag,
  DisciplineHealthCategory,
  NormalizedCombustionCapability,
} from "./types";

const COMBUSTION_SIGNAL_TAGS = [
  "combustion",
  "burner",
  "fuel",
  "gas",
  "efficiency",
  "energy",
];

function mapDisciplineSeverity(
  status: DisciplineHealthCategory
): "low" | "medium" | "high" | "critical" {
  if (status === "critical") return "critical";
  if (status === "warning") return "high";
  if (status === "good") return "medium";
  return "low";
}

export function publishCombustionSignals(
  equipmentId: string,
  timestamp: string,
  overallScore: number,
  overallStatus: DisciplineHealthCategory,
  capabilities: NormalizedCombustionCapability[],
  correlationTags: CombustionCorrelationTag[]
): EngineeringSignal[] {
  const inputs: SignalBuilderInput[] = [];

  const statusCode =
    overallStatus === "excellent" || overallStatus === "good"
      ? "combustion-healthy"
      : overallStatus === "warning"
        ? "combustion-warning"
        : "combustion-critical";

  const statusDef = COMBUSTION_SIGNAL_DEFINITIONS.find(
    (s) => s.code === statusCode
  );

  inputs.push({
    equipmentId,
    capabilityId: "combustion",
    signalCode: statusCode,
    title: statusDef?.title ?? "Combustion Status",
    description: `Combustion discipline score ${overallScore}/100 — ${overallStatus}.`,
    severity: mapDisciplineSeverity(overallStatus),
    confidence: 82,
    status: overallStatus === "excellent" || overallStatus === "good" ? "cleared" : "active",
    currentValue: overallScore,
    targetValue: 90,
    deviation: 90 - overallScore,
    unit: "score",
    timestamp,
    businessImpact: "Combustion-side fuel and energy impact — placeholder.",
    recommendedAction: "Review combustion discipline evidence package for prioritized actions.",
    correlationTags: COMBUSTION_SIGNAL_TAGS,
    metadata: { discipline: "combustion" },
  });

  const excessAir = capabilities.find((c) => c.capabilityId === "excess-air");
  if (excessAir?.signal === "degraded") {
    inputs.push({
      equipmentId,
      capabilityId: "excess-air",
      signalCode: "excess-air-high",
      title: "Excess Air High",
      description: excessAir.observation,
      severity: "medium",
      confidence: excessAir.confidence,
      currentValue: excessAir.metricValue,
      targetValue: 20,
      deviation: excessAir.deviation,
      unit: excessAir.metricUnit,
      timestamp,
      businessImpact: "Excess air increases flue gas volume and stack losses.",
      recommendedAction: excessAir.recommendation,
      correlationTags: COMBUSTION_SIGNAL_TAGS,
    });
  }

  const co = capabilities.find((c) => c.capabilityId === "carbon-monoxide");
  const o2 = capabilities.find((c) => c.capabilityId === "oxygen");
  if (co?.signal === "degraded") {
    inputs.push({
      equipmentId,
      capabilityId: "carbon-monoxide",
      signalCode: "incomplete-combustion",
      title: "Incomplete Combustion",
      description: co.observation,
      severity: "high",
      confidence: co.confidence,
      currentValue: co.metricValue,
      targetValue: 25,
      deviation: co.deviation,
      unit: co.metricUnit,
      timestamp,
      businessImpact: "Incomplete combustion risk — fuel waste and safety concern.",
      recommendedAction: co.recommendation,
      correlationTags: [...COMBUSTION_SIGNAL_TAGS, "safety"],
      metadata: { o2Status: o2?.status ?? "unknown" },
    });
  }

  const burner = capabilities.find((c) => c.capabilityId === "burner-performance");
  if (burner?.signal === "degraded") {
    inputs.push({
      equipmentId,
      capabilityId: "burner-performance",
      signalCode: "burner-performance-low",
      title: "Burner Performance Low",
      description: burner.observation,
      severity: "medium",
      confidence: burner.confidence,
      currentValue: burner.metricValue,
      targetValue: 90,
      deviation: burner.deviation,
      unit: burner.metricUnit,
      timestamp,
      businessImpact: "Burner performance degradation impacts combustion efficiency.",
      recommendedAction: burner.recommendation,
      correlationTags: COMBUSTION_SIGNAL_TAGS,
    });
  }

  const gas = capabilities.find((c) => c.capabilityId === "specific-gas");
  const efficiency = capabilities.find((c) => c.capabilityId === "boiler-efficiency");
  if (gas?.signal === "degraded" && efficiency?.signal === "degraded") {
    inputs.push({
      equipmentId,
      capabilityId: "specific-gas",
      signalCode: "high-fuel-consumption",
      title: "High Fuel Consumption",
      description: `${gas.observation} Combined with ${efficiency.observation}`,
      severity: "medium",
      confidence: Math.round((gas.confidence + efficiency.confidence) / 2),
      currentValue: gas.metricValue,
      targetValue: 83,
      deviation: gas.deviation,
      unit: gas.metricUnit,
      timestamp,
      businessImpact: "Elevated specific gas with efficiency degradation.",
      recommendedAction: gas.recommendation,
      correlationTags: COMBUSTION_SIGNAL_TAGS,
    });
  }

  for (const tag of correlationTags) {
    inputs.push({
      equipmentId,
      capabilityId: "combustion",
      signalCode: `correlation-${tag.id}`,
      title: tag.label,
      description: tag.reason,
      severity: tag.strength === "strong" ? "high" : "medium",
      confidence: 80,
      currentValue: overallScore,
      targetValue: 90,
      deviation: 90 - overallScore,
      unit: "score",
      timestamp,
      businessImpact: tag.reason,
      recommendedAction: `Investigate correlated capabilities: ${tag.capabilities.join(", ")}.`,
      correlationTags: [...COMBUSTION_SIGNAL_TAGS, tag.id],
      metadata: { correlationId: tag.id },
    });
  }

  return buildEngineeringSignals(inputs);
}
