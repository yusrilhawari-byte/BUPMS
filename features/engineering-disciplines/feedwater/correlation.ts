/**
 * Feedwater internal engineering correlation rules.
 */

import type { FeedwaterCorrelationTag, NormalizedFeedwaterCapability } from "./types";

type FeedwaterCorrelationRule = {
  id: string;
  label: string;
  capabilities: string[];
  requiredSignals: ("degraded" | "stable")[];
  reason: string;
  strength: "strong" | "medium" | "weak";
};

const FEEDWATER_CORRELATION_RULES: FeedwaterCorrelationRule[] = [
  { id: "heat-recovery-loss", label: "Heat Recovery Loss", capabilities: ["feedwater-temperature", "economizer-performance"], requiredSignals: ["degraded", "degraded"], reason: "Feedwater temperature low with economizer performance low confirms heat recovery loss.", strength: "strong" },
  { id: "pump-fouling", label: "Pump Fouling", capabilities: ["feedwater-pressure", "feedwater-pump"], requiredSignals: ["degraded", "degraded"], reason: "Feedwater pressure low with pump current elevated indicates pump fouling or restriction.", strength: "strong" },
  { id: "hydraulic-instability", label: "Hydraulic Instability", capabilities: ["feedwater-pressure", "feedwater-pump"], requiredSignals: ["degraded", "degraded"], reason: "Pump RPM unstable with pressure instability indicates hydraulic control issues.", strength: "medium" },
  { id: "steam-loss", label: "Steam Loss", capabilities: ["condensate-return", "makeup-water-ratio"], requiredSignals: ["degraded", "degraded"], reason: "Condensate return low with makeup water high indicates steam loss in process.", strength: "strong" },
  { id: "poor-deaeration", label: "Poor Deaeration", capabilities: ["deaerator-performance", "feedwater-temperature"], requiredSignals: ["degraded", "degraded"], reason: "Deaerator pressure and temperature below target indicates poor deaeration.", strength: "strong" },
  { id: "fuel-waste-risk", label: "Fuel Waste Risk", capabilities: ["feedwater-temperature", "makeup-water-ratio"], requiredSignals: ["degraded", "degraded"], reason: "Low feedwater temperature with high makeup dependency increases fuel consumption per ton steam.", strength: "medium" },
  { id: "heat-transfer-loss", label: "Heat Transfer Loss", capabilities: ["economizer-performance", "feedwater-temperature"], requiredSignals: ["degraded", "degraded"], reason: "Economizer performance low with feedwater temperature low confirms heat transfer loss.", strength: "strong" },
  { id: "delivery-problem", label: "Feedwater Delivery Problem", capabilities: ["feedwater-pump", "feedwater-performance"], requiredSignals: ["degraded", "degraded"], reason: "Pump performance low with feedwater flow degradation indicates delivery problem.", strength: "medium" },
  { id: "makeup-dependency", label: "High Makeup Dependency", capabilities: ["condensate-return", "feedwater-temperature"], requiredSignals: ["degraded", "degraded"], reason: "Low condensate return with low feedwater temperature indicates high makeup dependency.", strength: "medium" },
];

function getSignal(capabilities: NormalizedFeedwaterCapability[], id: string) {
  return capabilities.find((c) => c.capabilityId === id)?.signal ?? "unknown";
}

export function evaluateFeedwaterCorrelations(
  capabilities: NormalizedFeedwaterCapability[],
  external?: { specificGasHigh?: boolean; stackLossHigh?: boolean }
): FeedwaterCorrelationTag[] {
  const tags: FeedwaterCorrelationTag[] = [];

  for (const rule of FEEDWATER_CORRELATION_RULES) {
    const signals = rule.capabilities.map((id) => getSignal(capabilities, id));
    const match = rule.requiredSignals.every((req, i) => signals[i] === req);
    if (match) tags.push({ id: rule.id, label: rule.label, capabilities: rule.capabilities, reason: rule.reason, strength: rule.strength });
  }

  if (external?.specificGasHigh && getSignal(capabilities, "feedwater-temperature") === "degraded") {
    tags.push({ id: "fuel-waste-external", label: "Fuel Waste Risk", capabilities: ["feedwater-temperature"], reason: "Feedwater temperature low with elevated specific gas consumption confirms fuel waste risk.", strength: "strong" });
  }
  if (external?.stackLossHigh && getSignal(capabilities, "economizer-performance") === "degraded") {
    tags.push({ id: "stack-heat-transfer", label: "Heat Transfer Loss", capabilities: ["economizer-performance"], reason: "Economizer performance low with elevated stack loss confirms heat transfer degradation.", strength: "strong" });
  }

  return tags;
}
