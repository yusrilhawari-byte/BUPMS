/**
 * Water Treatment discipline registry — capability weights and signal definitions.
 */

export type WaterTreatmentCapabilityWeight = {
  capabilityId: string;
  title: string;
  weight: number;
};

export const WATER_TREATMENT_CAPABILITY_WEIGHTS: WaterTreatmentCapabilityWeight[] =
  [
    {
      capabilityId: "softener-performance",
      title: "Softener Performance Index",
      weight: 0.11,
    },
    { capabilityId: "resin-health", title: "Resin Health Index", weight: 0.09 },
    {
      capabilityId: "water-hardness",
      title: "Water Hardness Index",
      weight: 0.11,
    },
    {
      capabilityId: "conductivity-management",
      title: "Conductivity Management Index",
      weight: 0.1,
    },
    {
      capabilityId: "ph-management",
      title: "pH Management Index",
      weight: 0.09,
    },
    {
      capabilityId: "chemical-dosing",
      title: "Chemical Dosing Health Index",
      weight: 0.1,
    },
    {
      capabilityId: "blowdown-optimization",
      title: "Blowdown Optimization Index",
      weight: 0.1,
    },
    {
      capabilityId: "cycles-of-concentration",
      title: "Cycles Of Concentration Index",
      weight: 0.09,
    },
    {
      capabilityId: "deaerator-water-quality",
      title: "Deaerator Water Quality Index",
      weight: 0.08,
    },
    {
      capabilityId: "overall-water-treatment",
      title: "Overall Water Treatment Health",
      weight: 0.13,
    },
  ];

export const WATER_TREATMENT_DISCIPLINE_THRESHOLDS = {
  excellent: 90,
  healthy: 80,
  attention: 70,
  warning: 60,
  critical: 0,
} as const;

export const WATER_TREATMENT_GRADE_THRESHOLDS = {
  aPlus: 95,
  a: 90,
  b: 80,
  c: 70,
  d: 60,
  critical: 0,
} as const;

export const WATER_TREATMENT_SIGNAL_DEFINITIONS = [
  {
    code: "water-treatment-healthy",
    title: "Water Treatment Healthy",
    defaultSeverity: "low" as const,
    correlationTags: ["water-treatment", "water", "chemistry"],
  },
  {
    code: "water-treatment-warning",
    title: "Water Treatment Warning",
    defaultSeverity: "medium" as const,
    correlationTags: ["water-treatment", "water", "chemistry"],
  },
  {
    code: "water-treatment-critical",
    title: "Water Treatment Critical",
    defaultSeverity: "high" as const,
    correlationTags: ["water-treatment", "boiler", "corrosion"],
  },
  {
    code: "hardness-breakthrough",
    title: "Hardness Breakthrough",
    defaultSeverity: "high" as const,
    correlationTags: ["water-treatment", "softener", "hardness"],
  },
  {
    code: "resin-exhausted",
    title: "Resin Exhausted",
    defaultSeverity: "high" as const,
    correlationTags: ["water-treatment", "resin", "softener"],
  },
  {
    code: "conductivity-high",
    title: "Conductivity High",
    defaultSeverity: "medium" as const,
    correlationTags: ["water-treatment", "conductivity", "blowdown"],
  },
  {
    code: "conductivity-low",
    title: "Conductivity Low",
    defaultSeverity: "low" as const,
    correlationTags: ["water-treatment", "conductivity"],
  },
  {
    code: "chemical-overdose",
    title: "Chemical Overdose",
    defaultSeverity: "medium" as const,
    correlationTags: ["water-treatment", "chemical"],
  },
  {
    code: "chemical-underdose",
    title: "Chemical Underdose",
    defaultSeverity: "medium" as const,
    correlationTags: ["water-treatment", "chemical"],
  },
  {
    code: "blowdown-high",
    title: "Blowdown High",
    defaultSeverity: "medium" as const,
    correlationTags: ["water-treatment", "blowdown", "energy"],
  },
  {
    code: "blowdown-low",
    title: "Blowdown Low",
    defaultSeverity: "high" as const,
    correlationTags: ["water-treatment", "blowdown", "conductivity"],
  },
  {
    code: "oxygen-high",
    title: "Oxygen High",
    defaultSeverity: "high" as const,
    correlationTags: ["water-treatment", "oxygen", "corrosion"],
  },
  {
    code: "deaerator-poor",
    title: "Deaerator Poor",
    defaultSeverity: "high" as const,
    correlationTags: ["water-treatment", "deaerator", "oxygen"],
  },
  {
    code: "cycles-low",
    title: "Cycles Low",
    defaultSeverity: "medium" as const,
    correlationTags: ["water-treatment", "water", "efficiency"],
  },
  {
    code: "water-loss",
    title: "Water Loss",
    defaultSeverity: "medium" as const,
    correlationTags: ["water-treatment", "makeup", "water"],
  },
  {
    code: "softener-regeneration-required",
    title: "Softener Regeneration Required",
    defaultSeverity: "medium" as const,
    correlationTags: ["water-treatment", "softener"],
  },
] as const;

export function getWaterTreatmentCapabilityWeight(capabilityId: string): number {
  return (
    WATER_TREATMENT_CAPABILITY_WEIGHTS.find((w) => w.capabilityId === capabilityId)
      ?.weight ?? 0
  );
}
