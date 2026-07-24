/**
 * Root Cause Reasoning registry.
 * Single source of truth — no hardcoded reasoning in engine.
 */

import type { RootCauseReasoningRule } from "./types";

export const ROOT_CAUSE_REASONING_REGISTRY: RootCauseReasoningRule[] = [
  {
    id: "fuel-consumption-high",
    title: "Fuel Consumption High",
    description:
      "Elevated fuel consumption without proportional steam output — investigate combustion, scaling, and steam losses.",
    problemType: "fuel",
    possibleCauses: [
      "Excess Air",
      "Burner Degradation",
      "Tube Scaling",
      "Steam Leakage",
      "Poor Blowdown",
      "Low Heat Transfer",
    ],
    requiredEvidence: ["specific-gas", "excess-air", "burner-performance"],
    supportingDisciplines: ["combustion", "steam", "water-treatment"],
    relatedCapabilities: [
      "specific-gas",
      "excess-air",
      "burner-performance",
      "steam-production",
      "water-hardness",
      "blowdown-optimization",
    ],
    relatedSignals: ["fuel-waste", "steam-production-low"],
    relatedKpis: ["specific-gas", "boiler-efficiency", "steam-production"],
    activationFunction: "activateFuelConsumptionHigh",
    verificationTemplate: "verify-fuel-consumption",
    recommendationGroup: "combustion-fuel",
    businessImpactCategory: "fuel-cost",
  },
  {
    id: "boiler-efficiency-low",
    title: "Boiler Efficiency Low",
    description:
      "Boiler thermal efficiency below engineering target — isolate combustion, scaling, and distribution causes.",
    problemType: "efficiency",
    possibleCauses: [
      "Scale",
      "Poor Combustion",
      "Steam Distribution Loss",
      "High Stack Loss",
      "Improper Blowdown",
    ],
    requiredEvidence: ["boiler-efficiency"],
    supportingDisciplines: ["combustion", "steam", "water-treatment"],
    relatedCapabilities: [
      "boiler-efficiency",
      "combustion-efficiency",
      "stack-loss",
      "steam-distribution",
      "water-hardness",
      "blowdown-optimization",
    ],
    relatedSignals: ["stack-loss", "steam-distribution-loss"],
    relatedKpis: ["boiler-efficiency", "combustion-efficiency", "stack-loss"],
    activationFunction: "activateBoilerEfficiencyLow",
    verificationTemplate: "verify-boiler-efficiency",
    recommendationGroup: "efficiency",
    businessImpactCategory: "fuel-efficiency",
  },
  {
    id: "high-conductivity",
    title: "High Conductivity",
    description:
      "Boiler water conductivity above control target — evaluate blowdown, analyzer, and chemical program.",
    problemType: "water-chemistry",
    possibleCauses: [
      "Low Blowdown",
      "Analyzer Drift",
      "Chemical Imbalance",
      "Poor Cycles Control",
    ],
    requiredEvidence: ["conductivity-management", "blowdown-optimization"],
    supportingDisciplines: ["water-treatment"],
    relatedCapabilities: [
      "conductivity-management",
      "blowdown-optimization",
      "cycles-of-concentration",
      "chemical-dosing",
    ],
    relatedSignals: ["conductivity-high", "blowdown-low"],
    relatedKpis: ["boiler-conductivity", "blowdown-performance"],
    activationFunction: "activateHighConductivity",
    verificationTemplate: "verify-conductivity",
    recommendationGroup: "water-treatment",
    businessImpactCategory: "water-energy",
  },
  {
    id: "high-hardness",
    title: "High Hardness",
    description:
      "Outlet water hardness breakthrough — investigate softener, resin, and sampling integrity.",
    problemType: "water-chemistry",
    possibleCauses: [
      "Softener Failure",
      "Resin Exhaustion",
      "Valve Leakage",
      "Bypass Open",
      "Sampling Error",
    ],
    requiredEvidence: ["water-hardness", "softener-performance"],
    supportingDisciplines: ["water-treatment"],
    relatedCapabilities: [
      "water-hardness",
      "softener-performance",
      "resin-health",
    ],
    relatedSignals: ["hardness-breakthrough", "resin-exhausted"],
    relatedKpis: ["water-hardness", "softener-health", "resin-health"],
    activationFunction: "activateHighHardness",
    verificationTemplate: "verify-hardness",
    recommendationGroup: "water-treatment",
    businessImpactCategory: "reliability",
  },
  {
    id: "steam-pressure-low",
    title: "Steam Pressure Low",
    description:
      "Steam pressure below setpoint — evaluate demand, distribution, and production capacity.",
    problemType: "steam",
    possibleCauses: [
      "Steam Demand Spike",
      "Distribution Restriction",
      "Production Loss",
      "Control Valve",
      "Steam Leak",
    ],
    requiredEvidence: ["steam-pressure"],
    supportingDisciplines: ["steam", "feedwater"],
    relatedCapabilities: [
      "steam-pressure",
      "steam-production",
      "steam-distribution",
      "steam-demand",
    ],
    relatedSignals: ["steam-pressure-low", "steam-distribution-loss"],
    relatedKpis: ["steam-pressure", "steam-production", "steam-distribution"],
    activationFunction: "activateSteamPressureLow",
    verificationTemplate: "verify-steam-pressure",
    recommendationGroup: "steam",
    businessImpactCategory: "steam-availability",
  },
  {
    id: "high-oxygen",
    title: "High Oxygen",
    description:
      "Elevated dissolved oxygen in feedwater — investigate deaerator and air ingress.",
    problemType: "oxygen",
    possibleCauses: [
      "Poor Deaerator",
      "Air Leakage",
      "Poor Venting",
      "Sampling Error",
    ],
    requiredEvidence: ["deaerator-water-quality"],
    supportingDisciplines: ["water-treatment", "feedwater"],
    relatedCapabilities: [
      "deaerator-water-quality",
      "deaerator-performance",
      "chemical-dosing",
    ],
    relatedSignals: ["oxygen-high", "deaerator-poor"],
    relatedKpis: ["deaerator-water-quality", "chemical-dosing-health"],
    activationFunction: "activateHighOxygen",
    verificationTemplate: "verify-oxygen",
    recommendationGroup: "water-treatment",
    businessImpactCategory: "corrosion",
  },
  {
    id: "high-chemical-consumption",
    title: "High Chemical Consumption",
    description:
      "Chemical program consumption above baseline — evaluate dosing, water quality, and controller.",
    problemType: "chemical",
    possibleCauses: [
      "Water Quality",
      "Overdosing",
      "Controller Failure",
      "Leakage",
      "Chemical Program",
    ],
    requiredEvidence: ["chemical-dosing"],
    supportingDisciplines: ["water-treatment"],
    relatedCapabilities: ["chemical-dosing", "ph-management"],
    relatedSignals: ["chemical-overdose", "chemical-underdose"],
    relatedKpis: ["chemical-dosing-health"],
    activationFunction: "activateHighChemicalConsumption",
    verificationTemplate: "verify-chemical",
    recommendationGroup: "water-treatment",
    businessImpactCategory: "chemical",
  },
  {
    id: "low-condensate-return",
    title: "Low Condensate Return",
    description:
      "Condensate recovery below target — investigate steam leaks, flash losses, and drain conditions.",
    problemType: "condensate",
    possibleCauses: [
      "Steam Leak",
      "Flash Steam Loss",
      "Drain Open",
      "Production Change",
      "Recovery Failure",
    ],
    requiredEvidence: ["condensate-return", "makeup-water-ratio"],
    supportingDisciplines: ["feedwater", "steam"],
    relatedCapabilities: [
      "condensate-return",
      "makeup-water-ratio",
      "flash-tank-performance",
    ],
    relatedSignals: ["condensate-loss"],
    relatedKpis: ["condensate-return", "makeup-water-ratio"],
    activationFunction: "activateLowCondensateReturn",
    verificationTemplate: "verify-condensate",
    recommendationGroup: "feedwater",
    businessImpactCategory: "water-cost",
  },
];

export function getReasoningRuleById(
  id: string
): RootCauseReasoningRule | undefined {
  return ROOT_CAUSE_REASONING_REGISTRY.find((r) => r.id === id);
}

export function getRulesByProblemType(
  problemType: string
): RootCauseReasoningRule[] {
  return ROOT_CAUSE_REASONING_REGISTRY.filter(
    (r) => r.problemType === problemType
  );
}
