/**
 * Water Treatment internal engineering correlation rules.
 */

import type {
  NormalizedWaterTreatmentCapability,
  WaterTreatmentCorrelationTag,
} from "./types";

type WaterTreatmentCorrelationRule = {
  id: string;
  label: string;
  capabilities: string[];
  requiredSignals: ("degraded" | "stable")[];
  reason: string;
  strength: "strong" | "medium" | "weak";
};

const WATER_TREATMENT_CORRELATION_RULES: WaterTreatmentCorrelationRule[] = [
  {
    id: "resin-exhausted",
    label: "Resin Exhausted",
    capabilities: ["water-hardness", "softener-performance"],
    requiredSignals: ["degraded", "degraded"],
    reason:
      "High hardness with low softener health confirms resin exhaustion or regeneration failure.",
    strength: "strong",
  },
  {
    id: "insufficient-blowdown",
    label: "Insufficient Blowdown",
    capabilities: ["conductivity-management", "blowdown-optimization"],
    requiredSignals: ["degraded", "degraded"],
    reason:
      "High conductivity with low blowdown indicates insufficient blowdown to control solids.",
    strength: "strong",
  },
  {
    id: "blowdown-waste",
    label: "Blowdown Wasting Energy",
    capabilities: ["blowdown-optimization", "conductivity-management"],
    requiredSignals: ["degraded", "stable"],
    reason:
      "High blowdown with good conductivity indicates energy and water waste from excessive blowdown.",
    strength: "medium",
  },
  {
    id: "incorrect-chemical-program",
    label: "Incorrect Chemical Program",
    capabilities: ["ph-management", "chemical-dosing"],
    requiredSignals: ["degraded", "degraded"],
    reason:
      "Low feedwater pH with elevated chemical dosing indicates incorrect chemical program balance.",
    strength: "strong",
  },
  {
    id: "oxygen-ingress",
    label: "Oxygen Ingress",
    capabilities: ["deaerator-water-quality", "chemical-dosing"],
    requiredSignals: ["degraded", "degraded"],
    reason:
      "Poor deaerator performance with high oxygen scavenger demand indicates oxygen ingress.",
    strength: "strong",
  },
  {
    id: "instrument-sample-issue",
    label: "Instrument / Sample Issue",
    capabilities: ["softener-performance", "water-hardness"],
    requiredSignals: ["stable", "degraded"],
    reason:
      "Good softener health with high hardness suggests analyzer drift or sampling error.",
    strength: "medium",
  },
  {
    id: "resin-fouling",
    label: "Resin Fouling",
    capabilities: ["resin-health", "softener-performance"],
    requiredSignals: ["degraded", "degraded"],
    reason:
      "Resin health degraded with softener performance loss indicates fouling or channeling.",
    strength: "strong",
  },
  {
    id: "chemical-imbalance",
    label: "Chemical Imbalance",
    capabilities: ["chemical-dosing", "conductivity-management"],
    requiredSignals: ["degraded", "degraded"],
    reason:
      "Chemical dosing inconsistency with conductivity deviation indicates program imbalance.",
    strength: "medium",
  },
];

function getSignal(
  capabilities: NormalizedWaterTreatmentCapability[],
  id: string
) {
  return capabilities.find((c) => c.capabilityId === id)?.signal ?? "unknown";
}

export function evaluateWaterTreatmentCorrelations(
  capabilities: NormalizedWaterTreatmentCapability[],
  external?: {
    feedwaterHealthy?: boolean;
    condensateReturnLow?: boolean;
    makeupHigh?: boolean;
  }
): WaterTreatmentCorrelationTag[] {
  const tags: WaterTreatmentCorrelationTag[] = [];

  for (const rule of WATER_TREATMENT_CORRELATION_RULES) {
    const signals = rule.capabilities.map((id) => getSignal(capabilities, id));
    const match = rule.requiredSignals.every((req, i) => signals[i] === req);
    if (match) {
      tags.push({
        id: rule.id,
        label: rule.label,
        capabilities: rule.capabilities,
        reason: rule.reason,
        strength: rule.strength,
      });
    }
  }

  if (
    getSignal(capabilities, "cycles-of-concentration") === "degraded" &&
    external?.makeupHigh
  ) {
    tags.push({
      id: "water-efficiency-problem",
      label: "Water Efficiency Problem",
      capabilities: ["cycles-of-concentration"],
      reason:
        "Low cycles of concentration with high makeup water indicates water efficiency problem.",
      strength: "strong",
    });
  }

  if (
    getSignal(capabilities, "chemical-dosing") === "degraded" &&
    external?.condensateReturnLow
  ) {
    tags.push({
      id: "chemical-loss",
      label: "Chemical Loss",
      capabilities: ["chemical-dosing"],
      reason:
        "Elevated chemical consumption with low condensate return indicates chemical loss in steam system.",
      strength: "medium",
    });
  }

  if (
    getSignal(capabilities, "deaerator-water-quality") === "degraded" &&
    !tags.some((t) => t.id === "oxygen-ingress")
  ) {
    tags.push({
      id: "deaerator-degradation",
      label: "Deaerator Degradation",
      capabilities: ["deaerator-water-quality"],
      reason: "Deaerator water quality below target increases corrosion risk.",
      strength: "medium",
    });
  }

  return tags;
}
