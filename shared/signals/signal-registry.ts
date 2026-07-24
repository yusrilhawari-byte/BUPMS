/**
 * Engineering Signal Registry.
 * Future capabilities register new signal codes here — no engine changes.
 */

import type { SignalCategory } from "./categories";
import type { SignalSeverity } from "./severity";

export type SignalRegistryEntry = {
  code: string;
  title: string;
  category: SignalCategory;
  capabilityId: string;
  defaultSeverity: SignalSeverity;
  description: string;
  correlationTags: string[];
};

export const SIGNAL_REGISTRY: SignalRegistryEntry[] = [
  {
    code: "boiler-efficiency-low",
    title: "Boiler Efficiency Below Target",
    category: "efficiency",
    capabilityId: "boiler-efficiency",
    defaultSeverity: "medium",
    description: "Boiler thermal efficiency is below engineering target.",
    correlationTags: ["efficiency", "combustion", "gas"],
  },
  {
    code: "specific-gas-high",
    title: "Specific Gas Consumption Above Target",
    category: "gas",
    capabilityId: "specific-gas",
    defaultSeverity: "medium",
    description: "Specific gas consumption exceeds engineering benchmark.",
    correlationTags: ["gas", "efficiency", "combustion"],
  },
  {
    code: "feedwater-temp-low",
    title: "Feedwater Temperature Below Target",
    category: "feedwater",
    capabilityId: "feedwater",
    defaultSeverity: "medium",
    description: "Feedwater temperature below economizer recovery target.",
    correlationTags: ["feedwater", "efficiency"],
  },
  {
    code: "steam-production-drop",
    title: "Steam Production Decline",
    category: "steam",
    capabilityId: "steam-load",
    defaultSeverity: "medium",
    description: "Steam production rate has declined from baseline.",
    correlationTags: ["steam", "performance"],
  },
  {
    code: "o2-high",
    title: "Excess Oxygen Above Target",
    category: "combustion",
    capabilityId: "combustion",
    defaultSeverity: "medium",
    description: "Excess O₂ in flue gas above combustion setpoint.",
    correlationTags: ["combustion", "efficiency", "gas"],
  },
  {
    code: "co-high",
    title: "Carbon Monoxide Elevated",
    category: "combustion",
    capabilityId: "combustion",
    defaultSeverity: "high",
    description: "CO level indicates incomplete combustion.",
    correlationTags: ["combustion", "safety", "efficiency"],
  },
  {
    code: "condensate-return-low",
    title: "Condensate Return Below Target",
    category: "utility",
    capabilityId: "condensate",
    defaultSeverity: "high",
    description: "Condensate return rate below energy recovery target.",
    correlationTags: ["condensate", "energy", "feedwater"],
  },
  {
    code: "stack-temperature-high",
    title: "Stack Temperature Elevated",
    category: "combustion",
    capabilityId: "stack-temperature",
    defaultSeverity: "medium",
    description: "Flue gas stack temperature above efficiency target.",
    correlationTags: ["combustion", "efficiency", "environment"],
  },
  {
    code: "blowdown-rate-high",
    title: "Blowdown Rate Above Target",
    category: "water-treatment",
    capabilityId: "blowdown",
    defaultSeverity: "medium",
    description: "Boiler blowdown rate exceeds water treatment target.",
    correlationTags: ["water-treatment", "efficiency"],
  },
  {
    code: "correlation-detected",
    title: "Engineering Correlation Detected",
    category: "system",
    capabilityId: "engineering-correlation",
    defaultSeverity: "medium",
    description: "Correlation engine detected related engineering degradation.",
    correlationTags: ["correlation", "system"],
  },
];

export function getSignalRegistryEntry(
  code: string
): SignalRegistryEntry | undefined {
  return SIGNAL_REGISTRY.find((entry) => entry.code === code);
}

export function getSignalsForCapability(
  capabilityId: string
): SignalRegistryEntry[] {
  return SIGNAL_REGISTRY.filter((entry) => entry.capabilityId === capabilityId);
}

export function registerSignal(entry: SignalRegistryEntry): void {
  const existing = SIGNAL_REGISTRY.findIndex((e) => e.code === entry.code);
  if (existing >= 0) {
    SIGNAL_REGISTRY[existing] = entry;
  } else {
    SIGNAL_REGISTRY.push(entry);
  }
}
