/**
 * Steam discipline registry — capability weights and signal definitions.
 */

export type SteamCapabilityWeight = {
  capabilityId: string;
  title: string;
  weight: number;
};

export const STEAM_CAPABILITY_WEIGHTS: SteamCapabilityWeight[] = [
  { capabilityId: "steam-production", title: "Steam Production Index", weight: 0.15 },
  { capabilityId: "steam-pressure", title: "Steam Pressure Stability", weight: 0.12 },
  { capabilityId: "steam-temperature", title: "Steam Temperature Stability", weight: 0.12 },
  { capabilityId: "steam-quality", title: "Steam Quality Index", weight: 0.14 },
  { capabilityId: "steam-header", title: "Steam Header Performance", weight: 0.1 },
  { capabilityId: "steam-distribution", title: "Steam Distribution Index", weight: 0.14 },
  { capabilityId: "steam-demand", title: "Steam Demand Matching", weight: 0.13 },
  { capabilityId: "flash-tank-performance", title: "Flash Tank Recovery Index", weight: 0.1 },
];

export const STEAM_DISCIPLINE_THRESHOLDS = {
  excellent: 90,
  healthy: 80,
  attention: 70,
  warning: 60,
  critical: 0,
} as const;

export const STEAM_GRADE_THRESHOLDS = {
  aPlus: 95,
  a: 90,
  b: 80,
  c: 70,
  d: 60,
  critical: 0,
} as const;

export const STEAM_SIGNAL_DEFINITIONS = [
  { code: "steam-healthy", title: "Steam Healthy", defaultSeverity: "low" as const, correlationTags: ["steam", "production", "energy"] },
  { code: "steam-warning", title: "Steam Warning", defaultSeverity: "medium" as const, correlationTags: ["steam", "header", "energy"] },
  { code: "steam-critical", title: "Steam Critical", defaultSeverity: "high" as const, correlationTags: ["steam", "boiler", "energy"] },
  { code: "steam-production-low", title: "Steam Production Low", defaultSeverity: "medium" as const, correlationTags: ["steam", "production", "boiler"] },
  { code: "steam-pressure-low", title: "Steam Pressure Low", defaultSeverity: "medium" as const, correlationTags: ["steam", "pressure", "header"] },
  { code: "steam-temperature-low", title: "Steam Temperature Low", defaultSeverity: "medium" as const, correlationTags: ["steam", "temperature", "energy"] },
  { code: "steam-quality-low", title: "Steam Quality Low", defaultSeverity: "medium" as const, correlationTags: ["steam", "temperature", "production"] },
  { code: "steam-distribution-loss", title: "Steam Distribution Loss", defaultSeverity: "high" as const, correlationTags: ["steam", "distribution", "header"] },
  { code: "steam-demand-high", title: "Steam Demand High", defaultSeverity: "high" as const, correlationTags: ["steam", "demand", "production"] },
  { code: "steam-capacity-limit", title: "Steam Capacity Limit", defaultSeverity: "high" as const, correlationTags: ["steam", "production", "demand"] },
  { code: "flash-tank-performance-low", title: "Flash Tank Performance Low", defaultSeverity: "medium" as const, correlationTags: ["flash-tank", "energy", "steam"] },
  { code: "energy-recovery-loss", title: "Energy Recovery Loss", defaultSeverity: "medium" as const, correlationTags: ["flash-tank", "energy", "steam"] },
  { code: "wet-steam-risk", title: "Wet Steam Risk", defaultSeverity: "high" as const, correlationTags: ["steam", "temperature", "quality"] },
  { code: "steam-utilization-loss", title: "Steam Utilization Loss", defaultSeverity: "medium" as const, correlationTags: ["steam", "energy", "production"] },
] as const;

export function getSteamCapabilityWeight(capabilityId: string): number {
  return STEAM_CAPABILITY_WEIGHTS.find((w) => w.capabilityId === capabilityId)?.weight ?? 0;
}
