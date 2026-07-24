/**
 * Combustion discipline internal correlation rules.
 * Does not modify Engineering Correlation Engine.
 */

import type { CombustionCorrelationTag, NormalizedCombustionCapability } from "./types";

type CombustionCorrelationRule = {
  id: string;
  label: string;
  capabilities: string[];
  requiredSignals: ("degraded" | "stable" | "improved")[];
  reason: string;
  strength: "strong" | "medium" | "weak";
};

const COMBUSTION_CORRELATION_RULES: CombustionCorrelationRule[] = [
  {
    id: "efficiency-gas-o2-excess-air",
    label: "Possible Excess Air",
    capabilities: ["boiler-efficiency", "specific-gas", "oxygen"],
    requiredSignals: ["degraded", "degraded", "degraded"],
    reason: "Efficiency low + specific gas high + O₂ high indicates excess combustion air.",
    strength: "strong",
  },
  {
    id: "co-high-o2-low-incomplete",
    label: "Incomplete Combustion",
    capabilities: ["carbon-monoxide", "oxygen"],
    requiredSignals: ["degraded", "degraded"],
    reason: "CO high with elevated O₂ deviation suggests localized incomplete combustion.",
    strength: "strong",
  },
  {
    id: "stack-loss-heat-transfer",
    label: "Heat Transfer Loss",
    capabilities: ["stack-loss", "flue-gas-loss"],
    requiredSignals: ["degraded", "degraded"],
    reason: "Stack loss high with flue gas loss high confirms heat transfer loss via stack.",
    strength: "strong",
  },
  {
    id: "burner-efficiency-inspection",
    label: "Burner Inspection Required",
    capabilities: ["burner-performance", "boiler-efficiency"],
    requiredSignals: ["degraded", "degraded"],
    reason: "Burner performance low with efficiency low indicates burner inspection required.",
    strength: "medium",
  },
  {
    id: "combustion-efficiency-gas",
    label: "Combustion Fuel Waste",
    capabilities: ["combustion-efficiency", "specific-gas"],
    requiredSignals: ["degraded", "degraded"],
    reason: "Combustion efficiency and specific gas both degraded confirms fuel waste.",
    strength: "medium",
  },
];

function getCapabilitySignal(
  capabilities: NormalizedCombustionCapability[],
  capabilityId: string
): "degraded" | "stable" | "improved" | "unknown" {
  return (
    capabilities.find((c) => c.capabilityId === capabilityId)?.signal ?? "unknown"
  );
}

export function evaluateCombustionCorrelations(
  capabilities: NormalizedCombustionCapability[]
): CombustionCorrelationTag[] {
  const tags: CombustionCorrelationTag[] = [];

  for (const rule of COMBUSTION_CORRELATION_RULES) {
    const signals = rule.capabilities.map((id) =>
      getCapabilitySignal(capabilities, id)
    );

    const allMatch = rule.requiredSignals.every(
      (required, i) => signals[i] === required
    );

    if (allMatch) {
      tags.push({
        id: rule.id,
        label: rule.label,
        capabilities: rule.capabilities,
        reason: rule.reason,
        strength: rule.strength,
      });
    }
  }

  return tags;
}
