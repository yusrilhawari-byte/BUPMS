/**
 * Engineering Opportunity registry.
 * ALL weights, merge rules, opportunity patterns, owners — no hardcoded values in engine.
 */

import type {
  ExecutionWindowRule,
  OpportunityCategory,
  OpportunityMergeGroup,
  OpportunityRegistryEntry,
  OpportunityOwnerRule,
  OpportunityScoreWeights,
} from "./types";

export const OPPORTUNITY_SCORE_WEIGHTS: OpportunityScoreWeights = {
  potentialSaving: 0.18,
  businessValue: 0.18,
  engineeringConfidence: 0.12,
  executionDifficulty: 0.1,
  operationalRisk: 0.08,
  implementationCost: 0.08,
  paybackPotential: 0.12,
  healthStability: 0.06,
  timelineStability: 0.04,
  forecastStability: 0.04,
};

export const CATEGORY_LABELS: Record<OpportunityCategory, string> = {
  "fuel-optimization": "Fuel Optimization",
  "steam-optimization": "Steam Optimization",
  "water-optimization": "Water Optimization",
  "chemical-optimization": "Chemical Optimization",
  "combustion-optimization": "Combustion Optimization",
  "feedwater-optimization": "Feedwater Optimization",
  "water-treatment-optimization": "Water Treatment Optimization",
  "reliability-improvement": "Reliability Improvement",
  "availability-improvement": "Availability Improvement",
  "maintenance-optimization": "Maintenance Optimization",
  "capacity-improvement": "Capacity Improvement",
  "efficiency-improvement": "Efficiency Improvement",
};

export const OPPORTUNITY_MERGE_REGISTRY: OpportunityMergeGroup[] = [
  {
    id: "optimize-excess-air",
    mergedTitle: "Optimize Excess Air",
    mergedDescription:
      "Combustion operates safely with excess air above target — fuel saving opportunity through combustion tuning.",
    mergedAction:
      "Tune excess air to combustion curve target during normal operation — verify O₂ and specific gas improvement.",
    category: "combustion-optimization",
    disciplines: ["combustion"],
    matchKeywords: [
      "excess air",
      "specific gas",
      "oxygen",
      "o2",
      "combustion stable",
      "slightly high",
      "above target",
    ],
    primaryDiscipline: "combustion",
    businessCategory: "fuel",
    stabilityKeywords: ["stable", "optimize", "tune", "improve", "opportunity"],
  },
  {
    id: "improve-condensate-recovery",
    mergedTitle: "Improve Condensate Recovery",
    mergedDescription:
      "Condensate system operational with recovery improvement potential.",
    mergedAction:
      "Survey and improve condensate recovery — optimize trap performance and reduce makeup water.",
    category: "water-optimization",
    disciplines: ["feedwater", "steam"],
    matchKeywords: ["condensate", "makeup water", "recovery", "return"],
    primaryDiscipline: "feedwater",
    businessCategory: "water",
    stabilityKeywords: ["improve", "optimize", "opportunity", "potential"],
  },
  {
    id: "optimize-blowdown",
    mergedTitle: "Optimize Blowdown Rate",
    mergedDescription:
      "Blowdown optimization opportunity — reduce water and chemical waste while maintaining water quality.",
    mergedAction:
      "Optimize blowdown controller setpoints — balance conductivity target with minimum blowdown rate.",
    category: "water-treatment-optimization",
    disciplines: ["water-treatment"],
    matchKeywords: ["blowdown", "conductivity", "cycles"],
    primaryDiscipline: "water-treatment",
    businessCategory: "chemical",
    stabilityKeywords: ["optimize", "reduce", "improve"],
  },
  {
    id: "enhance-feedwater-thermal",
    mergedTitle: "Enhance Feedwater Thermal Recovery",
    mergedDescription:
      "Economizer and feedwater thermal recovery improvement opportunity.",
    mergedAction:
      "Enhance feedwater thermal recovery — verify economizer performance and feedwater temperature target.",
    category: "feedwater-optimization",
    disciplines: ["feedwater"],
    matchKeywords: ["feedwater temperature", "economizer", "thermal", "heat recovery"],
    primaryDiscipline: "feedwater",
    businessCategory: "fuel",
    stabilityKeywords: ["improve", "enhance", "optimize"],
  },
  {
    id: "optimize-steam-distribution",
    mergedTitle: "Optimize Steam Distribution",
    mergedDescription:
      "Steam distribution efficiency improvement during stable production.",
    mergedAction:
      "Optimize steam header pressure and distribution — reduce distribution losses.",
    category: "steam-optimization",
    disciplines: ["steam"],
    matchKeywords: ["steam distribution", "header", "pressure", "demand"],
    primaryDiscipline: "steam",
    businessCategory: "steam",
    stabilityKeywords: ["optimize", "improve", "efficiency"],
  },
  {
    id: "reduce-chemical-consumption",
    mergedTitle: "Reduce Chemical Consumption",
    mergedDescription:
      "Chemical program optimization opportunity without water quality compromise.",
    mergedAction:
      "Review chemical dosing program — optimize controller setpoints and verify minimum effective dose.",
    category: "chemical-optimization",
    disciplines: ["water-treatment"],
    matchKeywords: ["chemical", "dosing", "consumption", "program"],
    primaryDiscipline: "water-treatment",
    businessCategory: "chemical",
    stabilityKeywords: ["reduce", "optimize", "review"],
  },
];

export const OPPORTUNITY_PATTERN_REGISTRY: OpportunityRegistryEntry[] = [
  {
    id: "opp-excess-air-tuning",
    title: "Optimize Excess Air",
    category: "combustion-optimization",
    discipline: "combustion",
    description:
      "Excess air above combustion curve target with stable combustion — fuel saving opportunity.",
    recommendedAction:
      "Tune excess air to target during normal operation without compromising safety margins.",
    matchKeywords: ["excess air", "oxygen", "specific gas"],
    requiredHealthMin: 70,
    relatedKPIs: ["excess-air", "specific-gas", "combustion-efficiency"],
    relatedCapabilities: ["excess-air", "specific-gas", "burner-performance"],
    potentialSavingTemplate: "~3–5% fuel reduction (placeholder)",
    roiTemplate: "Payback < 3 months (placeholder)",
  },
  {
    id: "opp-condensate-improvement",
    title: "Improve Condensate Return",
    category: "water-optimization",
    discipline: "feedwater",
    description:
      "Condensate recovery below best practice with stable steam system.",
    recommendedAction:
      "Improve condensate return rate through trap survey and header optimization.",
    matchKeywords: ["condensate", "makeup water"],
    requiredHealthMin: 65,
    relatedKPIs: ["condensate-return", "makeup-water-ratio"],
    relatedCapabilities: ["condensate-return", "makeup-water-ratio"],
    potentialSavingTemplate: "~10–15% makeup water reduction (placeholder)",
    roiTemplate: "Payback < 6 months (placeholder)",
  },
  {
    id: "opp-blowdown-optimization",
    title: "Optimize Blowdown",
    category: "water-treatment-optimization",
    discipline: "water-treatment",
    description:
      "Blowdown rate above minimum required — water and energy saving opportunity.",
    recommendedAction:
      "Optimize automatic blowdown controller to minimum rate maintaining conductivity target.",
    matchKeywords: ["blowdown", "conductivity", "cycles"],
    requiredHealthMin: 70,
    relatedKPIs: ["blowdown-performance", "boiler-conductivity"],
    relatedCapabilities: ["blowdown-optimization", "conductivity-management"],
    potentialSavingTemplate: "~5–8% water/chemical savings (placeholder)",
    roiTemplate: "Immediate payback (placeholder)",
  },
  {
    id: "opp-economizer-recovery",
    title: "Enhance Economizer Recovery",
    category: "feedwater-optimization",
    discipline: "feedwater",
    description:
      "Feedwater temperature below economizer design potential.",
    recommendedAction:
      "Enhance economizer heat recovery — verify feedwater temperature approach to design.",
    matchKeywords: ["economizer", "feedwater temperature", "thermal"],
    requiredHealthMin: 70,
    relatedKPIs: ["feedwater-temperature"],
    relatedCapabilities: ["economizer-performance", "feedwater-temperature"],
    potentialSavingTemplate: "~1–2% fuel savings (placeholder)",
    roiTemplate: "Payback < 12 months (placeholder)",
  },
  {
    id: "opp-combustion-efficiency",
    title: "Improve Combustion Efficiency",
    category: "efficiency-improvement",
    discipline: "combustion",
    description:
      "Combustion efficiency below best achievable with current hardware.",
    recommendedAction:
      "Optimize combustion parameters — burner tuning and excess air optimization.",
    matchKeywords: ["combustion efficiency", "burner", "efficiency"],
    requiredHealthMin: 75,
    relatedKPIs: ["combustion-efficiency", "boiler-efficiency"],
    relatedCapabilities: ["combustion-efficiency", "burner-performance"],
    potentialSavingTemplate: "~2–4% efficiency gain (placeholder)",
    roiTemplate: "Payback < 6 months (placeholder)",
  },
  {
    id: "opp-steam-header",
    title: "Optimize Steam Header Pressure",
    category: "steam-optimization",
    discipline: "steam",
    description:
      "Steam header pressure optimization opportunity during stable demand.",
    recommendedAction:
      "Review steam header pressure setpoint — optimize for minimum fuel while meeting demand.",
    matchKeywords: ["steam pressure", "header", "distribution"],
    requiredHealthMin: 70,
    relatedKPIs: ["steam-pressure", "steam-distribution"],
    relatedCapabilities: ["steam-pressure", "steam-distribution"],
    potentialSavingTemplate: "~1–3% steam fuel savings (placeholder)",
    roiTemplate: "Payback < 4 months (placeholder)",
  },
  {
    id: "opp-preventive-maintenance",
    title: "Preventive Maintenance Optimization",
    category: "maintenance-optimization",
    discipline: "plant",
    description:
      "Shift from reactive to predictive maintenance for stable assets.",
    recommendedAction:
      "Schedule preventive maintenance optimization for stable high-performing capabilities.",
    matchKeywords: ["preventive", "maintenance", "future improvement"],
    requiredHealthMin: 80,
    relatedKPIs: [],
    relatedCapabilities: [],
    potentialSavingTemplate: "Reduced unplanned downtime (placeholder)",
    roiTemplate: "Long-term reliability gain (placeholder)",
  },
  {
    id: "opp-capacity-headroom",
    title: "Capacity Headroom Utilization",
    category: "capacity-improvement",
    discipline: "steam",
    description:
      "Steam production headroom available for additional load or efficiency.",
    recommendedAction:
      "Evaluate capacity headroom for production increase or efficiency project.",
    matchKeywords: ["capacity", "headroom", "production", "steam production"],
    requiredHealthMin: 85,
    relatedKPIs: ["steam-production", "production-capacity"],
    relatedCapabilities: ["steam-production", "steam-demand"],
    potentialSavingTemplate: "Production increase potential (placeholder)",
    roiTemplate: "Business case dependent (placeholder)",
  },
];

export const OPPORTUNITY_OWNER_REGISTRY: OpportunityOwnerRule[] = [
  {
    id: "owner-energy",
    categories: ["fuel-optimization", "combustion-optimization", "efficiency-improvement"],
    disciplines: ["combustion"],
    matchKeywords: ["fuel", "combustion", "excess air", "efficiency", "burner"],
    owner: "Energy Engineer",
  },
  {
    id: "owner-water-treatment",
    categories: ["water-treatment-optimization", "chemical-optimization"],
    disciplines: ["water-treatment"],
    matchKeywords: ["blowdown", "chemical", "conductivity", "water treatment"],
    owner: "Water Treatment",
  },
  {
    id: "owner-operator",
    categories: ["steam-optimization", "availability-improvement"],
    disciplines: ["steam", "feedwater"],
    matchKeywords: ["steam", "pressure", "header", "distribution"],
    owner: "Operator",
  },
  {
    id: "owner-maintenance",
    categories: ["maintenance-optimization", "reliability-improvement"],
    disciplines: ["plant", "combustion", "feedwater"],
    matchKeywords: ["maintenance", "preventive", "inspect", "cleaning"],
    owner: "Maintenance",
  },
  {
    id: "owner-reliability",
    categories: ["reliability-improvement"],
    disciplines: ["combustion", "water-treatment", "feedwater"],
    matchKeywords: ["reliability", "scaling", "tube", "predictive"],
    owner: "Reliability Engineer",
  },
  {
    id: "owner-shift-leader",
    categories: ["availability-improvement", "capacity-improvement"],
    disciplines: ["steam", "feedwater", "combustion"],
    matchKeywords: ["capacity", "production", "availability"],
    owner: "Shift Leader",
  },
  {
    id: "owner-utility-supervisor",
    categories: ["feedwater-optimization", "water-optimization"],
    disciplines: ["feedwater"],
    matchKeywords: ["condensate", "feedwater", "economizer"],
    owner: "Utility Supervisor",
  },
  {
    id: "owner-plant-manager",
    categories: ["capacity-improvement"],
    disciplines: ["steam", "plant"],
    matchKeywords: ["capacity", "production increase"],
    owner: "Plant Manager",
  },
];

export const EXECUTION_WINDOW_REGISTRY: ExecutionWindowRule[] = [
  { id: "win-high-today", category: "combustion-optimization", scoreMin: 80, executionWindow: "Today" },
  { id: "win-high-efficiency", category: "efficiency-improvement", scoreMin: 75, executionWindow: "Today" },
  { id: "win-fuel-shift", category: "fuel-optimization", scoreMin: 60, executionWindow: "Next Shift" },
  { id: "win-water-week", category: "water-optimization", scoreMin: 50, executionWindow: "This Week" },
  { id: "win-chemical-week", category: "chemical-optimization", scoreMin: 50, executionWindow: "This Week" },
  { id: "win-maint-shutdown", category: "maintenance-optimization", scoreMin: 40, executionWindow: "Shutdown" },
  { id: "win-capacity-long", category: "capacity-improvement", scoreMin: 30, executionWindow: "Long Term" },
  { id: "win-default-week", category: "reliability-improvement", scoreMin: 0, executionWindow: "This Week" },
];

export const STABILITY_TREND_SCORES: Record<string, number> = {
  improving: 90,
  stable: 80,
  recovered: 75,
  unknown: 50,
  declining: 20,
  "rapid-decline": 0,
};

export const FORECAST_STABILITY_SCORES: Record<string, number> = {
  improving: 90,
  stable: 80,
  degrading: 30,
  "critical-risk": 0,
};

export const EXECUTION_DIFFICULTY_SCORES: Record<OpportunityCategory, number> = {
  "combustion-optimization": 70,
  "fuel-optimization": 70,
  "efficiency-improvement": 65,
  "feedwater-optimization": 60,
  "steam-optimization": 55,
  "water-optimization": 55,
  "water-treatment-optimization": 50,
  "chemical-optimization": 50,
  "availability-improvement": 45,
  "reliability-improvement": 40,
  "maintenance-optimization": 35,
  "capacity-improvement": 25,
};

export function getMergeGroupByKeyword(
  text: string,
  isStableContext: boolean
): OpportunityMergeGroup | undefined {
  const lower = text.toLowerCase();
  return OPPORTUNITY_MERGE_REGISTRY.find((group) => {
    const keywordMatch = group.matchKeywords.some((kw) => lower.includes(kw));
    const stabilityMatch =
      !isStableContext ||
      group.stabilityKeywords.some((kw) => lower.includes(kw)) ||
      !lower.includes("critical") &&
        !lower.includes("immediate") &&
        !lower.includes("failure");
    return keywordMatch && stabilityMatch;
  });
}

export function getOpportunityPatterns(): OpportunityRegistryEntry[] {
  return OPPORTUNITY_PATTERN_REGISTRY;
}

export function getScoreWeights(): OpportunityScoreWeights {
  return { ...OPPORTUNITY_SCORE_WEIGHTS };
}
