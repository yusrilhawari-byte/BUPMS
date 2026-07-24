/**
 * Feedwater discipline registry — capability weights and signal definitions.
 */

export type FeedwaterCapabilityWeight = {
  capabilityId: string;
  title: string;
  weight: number;
};

export const FEEDWATER_CAPABILITY_WEIGHTS: FeedwaterCapabilityWeight[] = [
  { capabilityId: "feedwater-performance", title: "Feedwater Performance Index", weight: 0.15 },
  { capabilityId: "feedwater-pump", title: "Feedwater Pump Performance", weight: 0.12 },
  { capabilityId: "deaerator-performance", title: "Deaerator Performance", weight: 0.12 },
  { capabilityId: "economizer-performance", title: "Economizer Performance", weight: 0.14 },
  { capabilityId: "feedwater-temperature", title: "Feedwater Thermal Index", weight: 0.14 },
  { capabilityId: "feedwater-pressure", title: "Pressure Stability Index", weight: 0.1 },
  { capabilityId: "condensate-return", title: "Condensate Recovery Ratio", weight: 0.13 },
  { capabilityId: "makeup-water-ratio", title: "Makeup Water Dependency", weight: 0.1 },
];

export const FEEDWATER_DISCIPLINE_THRESHOLDS = {
  excellent: 90,
  healthy: 80,
  attention: 70,
  warning: 60,
  critical: 0,
} as const;

export const FEEDWATER_GRADE_THRESHOLDS = {
  aPlus: 95,
  a: 90,
  b: 80,
  c: 70,
  d: 60,
  critical: 0,
} as const;

export const FEEDWATER_SIGNAL_DEFINITIONS = [
  { code: "feedwater-healthy", title: "Feedwater Healthy", defaultSeverity: "low" as const, correlationTags: ["feedwater", "thermal", "energy"] },
  { code: "feedwater-warning", title: "Feedwater Warning", defaultSeverity: "medium" as const, correlationTags: ["feedwater", "water", "energy"] },
  { code: "feedwater-critical", title: "Feedwater Critical", defaultSeverity: "high" as const, correlationTags: ["feedwater", "boiler", "energy"] },
  { code: "feedwater-temperature-low", title: "Feedwater Temperature Low", defaultSeverity: "medium" as const, correlationTags: ["feedwater", "thermal", "energy"] },
  { code: "feedwater-pressure-low", title: "Feedwater Pressure Low", defaultSeverity: "medium" as const, correlationTags: ["feedwater", "hydraulics", "pump"] },
  { code: "feedwater-flow-low", title: "Feedwater Flow Low", defaultSeverity: "medium" as const, correlationTags: ["feedwater", "pump", "boiler"] },
  { code: "feedwater-instability", title: "Feedwater Instability", defaultSeverity: "high" as const, correlationTags: ["feedwater", "hydraulics", "pump"] },
  { code: "pump-performance-low", title: "Pump Performance Low", defaultSeverity: "medium" as const, correlationTags: ["pump", "feedwater", "hydraulics"] },
  { code: "pump-overload", title: "Pump Overload", defaultSeverity: "high" as const, correlationTags: ["pump", "feedwater", "energy"] },
  { code: "deaerator-performance-low", title: "Deaerator Performance Low", defaultSeverity: "medium" as const, correlationTags: ["deaerator", "feedwater", "water"] },
  { code: "economizer-performance-low", title: "Economizer Performance Low", defaultSeverity: "medium" as const, correlationTags: ["economizer", "thermal", "energy"] },
  { code: "condensate-return-low", title: "Condensate Return Low", defaultSeverity: "high" as const, correlationTags: ["condensate", "feedwater", "energy"] },
  { code: "makeup-water-high", title: "Makeup Water High", defaultSeverity: "medium" as const, correlationTags: ["feedwater", "water", "energy"] },
  { code: "steam-loss-risk", title: "Steam Loss Risk", defaultSeverity: "high" as const, correlationTags: ["condensate", "steam", "energy"] },
  { code: "heat-recovery-loss", title: "Heat Recovery Loss", defaultSeverity: "medium" as const, correlationTags: ["economizer", "thermal", "energy"] },
  { code: "feedwater-conditioning-risk", title: "Feedwater Conditioning Risk", defaultSeverity: "medium" as const, correlationTags: ["deaerator", "feedwater", "water"] },
] as const;

export function getFeedwaterCapabilityWeight(capabilityId: string): number {
  return FEEDWATER_CAPABILITY_WEIGHTS.find((w) => w.capabilityId === capabilityId)?.weight ?? 0;
}
