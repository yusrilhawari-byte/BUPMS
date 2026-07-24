/**
 * Water Treatment discipline signal publishing via Signal Bus builder.
 */

import { buildEngineeringSignals } from "@/shared/signals";
import type { EngineeringSignal } from "@/shared/signals";
import type { SignalBuilderInput } from "@/shared/signals/signal-builder";

import type {
  NormalizedWaterTreatmentCapability,
  WaterTreatmentCorrelationTag,
  WaterTreatmentDisciplineStatus,
} from "./types";

const WT_SIGNAL_TAGS = [
  "water-treatment",
  "water",
  "chemistry",
  "softener",
  "blowdown",
  "conductivity",
  "corrosion",
  "deaerator",
];

function mapSeverity(
  status: WaterTreatmentDisciplineStatus
): "low" | "medium" | "high" | "critical" {
  if (status === "critical") return "critical";
  if (status === "warning" || status === "attention") return "high";
  if (status === "healthy") return "medium";
  return "low";
}

const CAPABILITY_SIGNAL_MAP: Record<string, string> = {
  "softener-performance": "softener-regeneration-required",
  "resin-health": "resin-exhausted",
  "water-hardness": "hardness-breakthrough",
  "conductivity-management": "conductivity-high",
  "ph-management": "chemical-underdose",
  "chemical-dosing": "chemical-overdose",
  "blowdown-optimization": "blowdown-high",
  "cycles-of-concentration": "cycles-low",
  "deaerator-water-quality": "deaerator-poor",
  "overall-water-treatment": "water-treatment-warning",
};

export function publishWaterTreatmentSignals(
  equipmentId: string,
  timestamp: string,
  overallScore: number,
  overallStatus: WaterTreatmentDisciplineStatus,
  capabilities: NormalizedWaterTreatmentCapability[],
  correlationTags: WaterTreatmentCorrelationTag[]
): EngineeringSignal[] {
  const inputs: SignalBuilderInput[] = [];

  const statusCode =
    overallStatus === "excellent" || overallStatus === "healthy"
      ? "water-treatment-healthy"
      : overallStatus === "warning" || overallStatus === "attention"
        ? "water-treatment-warning"
        : "water-treatment-critical";

  inputs.push({
    equipmentId,
    capabilityId: "water-treatment",
    signalCode: statusCode,
    title: statusCode.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    description: `Water treatment discipline score ${overallScore}/100 — ${overallStatus}.`,
    severity: mapSeverity(overallStatus),
    confidence: 80,
    status:
      overallStatus === "excellent" || overallStatus === "healthy"
        ? "cleared"
        : "active",
    currentValue: overallScore,
    targetValue: 88,
    deviation: 88 - overallScore,
    unit: "score",
    timestamp,
    businessImpact: "Water treatment chemistry and efficiency impact.",
    recommendedAction: "Review water treatment intelligence evidence package.",
    correlationTags: WT_SIGNAL_TAGS,
    metadata: { discipline: "water-treatment" },
  });

  for (const cap of capabilities) {
    if (cap.signal !== "degraded") continue;
    let code = CAPABILITY_SIGNAL_MAP[cap.capabilityId];
    if (cap.capabilityId === "blowdown-optimization") {
      code =
        cap.deviation < 0 ? "blowdown-low" : "blowdown-high";
    }
    if (cap.capabilityId === "conductivity-management") {
      code = cap.metricValue < 85 ? "conductivity-high" : "conductivity-low";
    }
    if (!code) continue;
    inputs.push({
      equipmentId,
      capabilityId: cap.capabilityId,
      signalCode: code,
      title: code.replace(/-/g, " "),
      description: cap.observation,
      severity: cap.status === "critical" ? "high" : "medium",
      confidence: cap.confidence,
      currentValue: cap.metricValue,
      targetValue: cap.metricValue - cap.deviation,
      deviation: cap.deviation,
      unit: cap.metricUnit,
      timestamp,
      businessImpact: cap.operationalImpact,
      recommendedAction: cap.recommendation,
      correlationTags: WT_SIGNAL_TAGS,
    });
  }

  for (const tag of correlationTags) {
    const codeMap: Record<string, string> = {
      "resin-exhausted": "resin-exhausted",
      "insufficient-blowdown": "blowdown-low",
      "blowdown-waste": "blowdown-high",
      "incorrect-chemical-program": "chemical-overdose",
      "oxygen-ingress": "oxygen-high",
      "instrument-sample-issue": "hardness-breakthrough",
      "water-efficiency-problem": "water-loss",
      "chemical-loss": "chemical-overdose",
      "deaerator-degradation": "deaerator-poor",
    };
    const code = codeMap[tag.id] ?? `correlation-${tag.id}`;
    inputs.push({
      equipmentId,
      capabilityId: "water-treatment",
      signalCode: code,
      title: tag.label,
      description: tag.reason,
      severity: tag.strength === "strong" ? "high" : "medium",
      confidence: 78,
      currentValue: overallScore,
      targetValue: 88,
      deviation: 88 - overallScore,
      unit: "score",
      timestamp,
      businessImpact: tag.reason,
      recommendedAction: `Investigate: ${tag.capabilities.join(", ")}.`,
      correlationTags: [...WT_SIGNAL_TAGS, tag.id],
    });
  }

  return buildEngineeringSignals(inputs);
}
