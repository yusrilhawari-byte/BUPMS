/**
 * Engineering correlation rules.
 * Configurable rules only — no UI logic, no calculations.
 */

import type {
  CapabilitySignal,
  CorrelationStrength,
  CorrelationType,
} from "./types";

export type CorrelationRule = {
  id: string;
  capabilityA: string;
  signalA: CapabilitySignal;
  capabilityB: string;
  signalB: CapabilitySignal;
  strength: CorrelationStrength;
  type: CorrelationType;
  reason: string;
};

export const CORRELATION_RULES: CorrelationRule[] = [
  {
    id: "efficiency-down-gas-up",
    capabilityA: "boiler-efficiency",
    signalA: "degraded",
    capabilityB: "specific-gas",
    signalB: "degraded",
    strength: "strong",
    type: "negative",
    reason:
      "Boiler efficiency declining while specific gas consumption rises indicates linked combustion-side fuel losses — excess air or incomplete heat recovery.",
  },
  {
    id: "efficiency-down-feedwater-down",
    capabilityA: "boiler-efficiency",
    signalA: "degraded",
    capabilityB: "feedwater",
    signalB: "degraded",
    strength: "medium",
    type: "positive",
    reason:
      "Concurrent efficiency and feedwater temperature decline suggests reduced economizer heat recovery contribution.",
  },
  {
    id: "stack-high-efficiency-down",
    capabilityA: "stack-temperature",
    signalA: "degraded",
    capabilityB: "boiler-efficiency",
    signalB: "degraded",
    strength: "strong",
    type: "negative",
    reason:
      "Elevated stack temperature with declining efficiency confirms stack heat loss as a primary degradation mechanism.",
  },
  {
    id: "combustion-degraded-efficiency-down",
    capabilityA: "combustion",
    signalA: "degraded",
    capabilityB: "boiler-efficiency",
    signalB: "degraded",
    strength: "strong",
    type: "negative",
    reason:
      "Combustion performance degradation directly impacts thermal efficiency through excess air and incomplete fuel utilization.",
  },
  {
    id: "combustion-degraded-gas-up",
    capabilityA: "combustion",
    signalA: "degraded",
    capabilityB: "specific-gas",
    signalB: "degraded",
    strength: "strong",
    type: "negative",
    reason:
      "Combustion inefficiency manifests as increased specific gas consumption per ton of steam produced.",
  },
  {
    id: "gas-up-steam-load-stable",
    capabilityA: "specific-gas",
    signalA: "degraded",
    capabilityB: "steam-load",
    signalB: "stable",
    strength: "medium",
    type: "negative",
    reason:
      "Rising gas consumption with stable steam load confirms fuel intensity increase independent of production volume.",
  },
];

export function getRulesForCapabilityPair(
  capabilityA: string,
  capabilityB: string
): CorrelationRule[] {
  return CORRELATION_RULES.filter(
    (rule) =>
      (rule.capabilityA === capabilityA && rule.capabilityB === capabilityB) ||
      (rule.capabilityA === capabilityB && rule.capabilityB === capabilityA)
  );
}
