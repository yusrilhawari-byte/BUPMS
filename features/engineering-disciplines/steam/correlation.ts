/**
 * Steam internal engineering correlation rules.
 */

import type { NormalizedSteamCapability, SteamCorrelationTag } from "./types";

type SteamCorrelationRule = {
  id: string;
  label: string;
  capabilities: string[];
  requiredSignals: ("degraded" | "stable")[];
  reason: string;
  strength: "strong" | "medium" | "weak";
};

const STEAM_CORRELATION_RULES: SteamCorrelationRule[] = [
  { id: "distribution-loss", label: "Steam Distribution Loss", capabilities: ["steam-pressure", "steam-header"], requiredSignals: ["degraded", "degraded"], reason: "Steam pressure low with header pressure low confirms steam distribution loss.", strength: "strong" },
  { id: "wet-steam-risk", label: "Wet Steam Risk", capabilities: ["steam-temperature", "steam-quality"], requiredSignals: ["degraded", "degraded"], reason: "Steam temperature low with steam quality low indicates wet steam carryover risk.", strength: "strong" },
  { id: "capacity-limitation", label: "Steam Capacity Limitation", capabilities: ["steam-demand", "steam-production"], requiredSignals: ["degraded", "degraded"], reason: "Steam demand high with production low indicates steam capacity limitation.", strength: "strong" },
  { id: "energy-recovery-loss", label: "Energy Recovery Loss", capabilities: ["flash-tank-performance", "steam-distribution"], requiredSignals: ["degraded", "degraded"], reason: "Flash tank recovery low with condensate system degradation indicates energy recovery loss.", strength: "strong" },
  { id: "distribution-instability", label: "Distribution Instability", capabilities: ["steam-pressure", "steam-distribution"], requiredSignals: ["stable", "degraded"], reason: "Steam pressure stable with flow instability indicates distribution control issues.", strength: "medium" },
  { id: "condensation-loss", label: "Condensation Loss", capabilities: ["steam-quality", "steam-distribution"], requiredSignals: ["degraded", "degraded"], reason: "Steam quality low with distribution losses indicates condensation in steam lines.", strength: "medium" },
];

function getSignal(capabilities: NormalizedSteamCapability[], id: string) {
  return capabilities.find((c) => c.capabilityId === id)?.signal ?? "unknown";
}

export function evaluateSteamCorrelations(
  capabilities: NormalizedSteamCapability[],
  external?: {
    combustionHealthy?: boolean;
    feedwaterHealthy?: boolean;
    specificGasHigh?: boolean;
  }
): SteamCorrelationTag[] {
  const tags: SteamCorrelationTag[] = [];

  for (const rule of STEAM_CORRELATION_RULES) {
    const signals = rule.capabilities.map((id) => getSignal(capabilities, id));
    const match = rule.requiredSignals.every((req, i) => signals[i] === req);
    if (match) tags.push({ id: rule.id, label: rule.label, capabilities: rule.capabilities, reason: rule.reason, strength: rule.strength });
  }

  if (
    getSignal(capabilities, "steam-production") === "degraded" &&
    external?.combustionHealthy &&
    external?.feedwaterHealthy
  ) {
    tags.push({
      id: "steam-side-restriction",
      label: "Steam Side Restriction",
      capabilities: ["steam-production"],
      reason: "Steam production low with combustion and feedwater healthy indicates steam side restriction.",
      strength: "strong",
    });
  }

  if (
    getSignal(capabilities, "steam-temperature") === "stable" &&
    external?.specificGasHigh
  ) {
    tags.push({
      id: "utilization-inefficiency",
      label: "Steam Utilization Inefficiency",
      capabilities: ["steam-temperature"],
      reason: "Steam temperature stable with elevated specific gas consumption indicates steam utilization inefficiency.",
      strength: "medium",
    });
  }

  const flashDegraded = getSignal(capabilities, "flash-tank-performance") === "degraded";
  const demandDegraded = getSignal(capabilities, "steam-demand") === "degraded";
  if (flashDegraded && !tags.some((t) => t.id === "energy-recovery-loss")) {
    tags.push({
      id: "flash-recovery-loss",
      label: "Energy Recovery Loss",
      capabilities: ["flash-tank-performance"],
      reason: "Flash tank recovery below target wastes condensate energy.",
      strength: "medium",
    });
  }
  if (demandDegraded && getSignal(capabilities, "steam-production") === "degraded" && !tags.some((t) => t.id === "capacity-limitation")) {
    tags.push({
      id: "steam-capacity-limit",
      label: "Steam Capacity Limit",
      capabilities: ["steam-demand", "steam-production"],
      reason: "Demand exceeds production capacity at current load.",
      strength: "strong",
    });
  }

  return tags;
}
