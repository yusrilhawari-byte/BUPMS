/**
 * Combustion discipline registry — capability weights and signal definitions.
 * Weights live here only — no hardcoded values in scoring calculations.
 */

export type CombustionCapabilityWeight = {
  capabilityId: string;
  title: string;
  weight: number;
};

export const COMBUSTION_CAPABILITY_WEIGHTS: CombustionCapabilityWeight[] = [
  { capabilityId: "boiler-efficiency", title: "Boiler Efficiency", weight: 0.14 },
  { capabilityId: "specific-gas", title: "Specific Gas Consumption", weight: 0.1 },
  { capabilityId: "gas-measurement", title: "Gas Measurement & Fuel Consumption", weight: 0.08 },
  { capabilityId: "combustion-efficiency", title: "Combustion Efficiency", weight: 0.1 },
  { capabilityId: "excess-air", title: "Excess Air Analysis", weight: 0.1 },
  { capabilityId: "oxygen", title: "O₂ Analysis", weight: 0.1 },
  { capabilityId: "carbon-dioxide", title: "CO₂ Analysis", weight: 0.08 },
  { capabilityId: "carbon-monoxide", title: "CO Analysis", weight: 0.1 },
  { capabilityId: "flue-gas-loss", title: "Flue Gas Loss", weight: 0.08 },
  { capabilityId: "stack-loss", title: "Stack Heat Loss", weight: 0.06 },
  { capabilityId: "burner-performance", title: "Burner Performance", weight: 0.06 },
];

export const COMBUSTION_DISCIPLINE_HEALTH_THRESHOLDS = {
  excellent: 90,
  good: 80,
  warning: 70,
  critical: 0,
} as const;

export const COMBUSTION_SIGNAL_DEFINITIONS = [
  {
    code: "combustion-healthy",
    title: "Combustion Healthy",
    defaultSeverity: "low" as const,
    description: "All combustion capabilities within engineering targets.",
    correlationTags: ["combustion", "efficiency", "burner"],
  },
  {
    code: "combustion-warning",
    title: "Combustion Warning",
    defaultSeverity: "medium" as const,
    description: "One or more combustion capabilities in warning band.",
    correlationTags: ["combustion", "efficiency", "fuel", "gas"],
  },
  {
    code: "combustion-critical",
    title: "Combustion Critical",
    defaultSeverity: "high" as const,
    description: "Critical combustion degradation detected.",
    correlationTags: ["combustion", "burner", "safety", "efficiency"],
  },
  {
    code: "excess-air-high",
    title: "Excess Air High",
    defaultSeverity: "medium" as const,
    description: "Excess combustion air above engineering setpoint.",
    correlationTags: ["combustion", "burner", "gas", "efficiency"],
  },
  {
    code: "incomplete-combustion",
    title: "Incomplete Combustion",
    defaultSeverity: "high" as const,
    description: "CO elevation with low O₂ indicates incomplete combustion.",
    correlationTags: ["combustion", "burner", "safety", "fuel"],
  },
  {
    code: "burner-performance-low",
    title: "Burner Performance Low",
    defaultSeverity: "medium" as const,
    description: "Burner performance index below engineering target.",
    correlationTags: ["combustion", "burner", "efficiency"],
  },
  {
    code: "high-fuel-consumption",
    title: "High Fuel Consumption",
    defaultSeverity: "medium" as const,
    description: "Specific gas consumption above benchmark with efficiency degradation.",
    correlationTags: ["combustion", "fuel", "gas", "energy"],
  },
] as const;

export function getCapabilityWeight(capabilityId: string): number {
  return (
    COMBUSTION_CAPABILITY_WEIGHTS.find((w) => w.capabilityId === capabilityId)
      ?.weight ?? 0
  );
}
