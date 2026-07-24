/**
 * Operational Priority registry.
 * ALL weights, merge rules, owner matrix, and action windows — no hardcoded values in engine.
 */

import type {
  ActionWindowRule,
  BusinessPriorityCategory,
  OperationalMergeGroup,
  OperationalPriorityLevel,
  OwnerAssignmentRule,
  RankingFactorWeights,
} from "./types";

export const RANKING_FACTOR_WEIGHTS: RankingFactorWeights = {
  engineeringRisk: 0.22,
  businessImpact: 0.2,
  confidence: 0.12,
  timelineTrend: 0.1,
  forecastSeverity: 0.1,
  healthScore: 0.1,
  signalSeverity: 0.08,
  supportingDisciplines: 0.08,
};

export const PRIORITY_LEVEL_ORDER: OperationalPriorityLevel[] = [
  "P1",
  "P2",
  "P3",
  "P4",
  "P5",
  "P6",
];

export const PRIORITY_LEVEL_LABELS: Record<OperationalPriorityLevel, string> = {
  P1: "Immediate",
  P2: "Today",
  P3: "Next Shift",
  P4: "Next Maintenance",
  P5: "Observe",
  P6: "Future Improvement",
};

export const OPERATIONAL_MERGE_REGISTRY: OperationalMergeGroup[] = [
  {
    id: "optimize-burner-combustion",
    mergedTitle: "Optimize Burner Combustion",
    mergedDescription:
      "Consolidated combustion tuning — excess air, fuel waste, and specific gas optimization.",
    mergedAction:
      "Optimize burner combustion — tune excess air, verify burner performance, and confirm specific gas target.",
    disciplines: ["combustion"],
    matchKeywords: [
      "excess air",
      "fuel waste",
      "specific gas",
      "burner",
      "combustion",
      "stack loss",
      "oxygen",
    ],
    primaryDiscipline: "combustion",
    requiredSkill: "Combustion Technician",
    businessCategory: "fuel",
  },
  {
    id: "restore-feedwater-stability",
    mergedTitle: "Restore Feedwater Stability",
    mergedDescription:
      "Consolidated feedwater system stabilization — pump, pressure, and thermal recovery.",
    mergedAction:
      "Inspect and stabilize feedwater system — verify pump performance, pressure, and thermal recovery.",
    disciplines: ["feedwater"],
    matchKeywords: [
      "feedwater pump",
      "feedwater pressure",
      "feedwater temperature",
      "feedwater instability",
      "economizer",
    ],
    primaryDiscipline: "feedwater",
    requiredSkill: "Boiler Operator",
    businessCategory: "availability",
  },
  {
    id: "restore-condensate-recovery",
    mergedTitle: "Restore Condensate Recovery",
    mergedDescription:
      "Consolidated condensate and makeup water balance restoration.",
    mergedAction:
      "Restore condensate recovery — survey traps, verify return flow, and reduce makeup water ratio.",
    disciplines: ["feedwater", "steam"],
    matchKeywords: [
      "condensate",
      "makeup water",
      "condensate return",
      "condensate loss",
      "steam leak",
    ],
    primaryDiscipline: "feedwater",
    requiredSkill: "Steam System Technician",
    businessCategory: "water",
  },
  {
    id: "optimize-water-treatment",
    mergedTitle: "Optimize Water Treatment Program",
    mergedDescription:
      "Consolidated water chemistry — conductivity, hardness, blowdown, and dosing.",
    mergedAction:
      "Optimize water treatment — verify blowdown, hardness control, and chemical dosing program.",
    disciplines: ["water-treatment"],
    matchKeywords: [
      "conductivity",
      "hardness",
      "blowdown",
      "chemical",
      "water treatment",
      "softener",
      "resin",
      "deaerator",
    ],
    primaryDiscipline: "water-treatment",
    requiredSkill: "Water Treatment Specialist",
    businessCategory: "chemical",
  },
  {
    id: "optimize-steam-delivery",
    mergedTitle: "Optimize Steam Delivery",
    mergedDescription:
      "Consolidated steam distribution, pressure, and demand matching.",
    mergedAction:
      "Optimize steam delivery — verify header pressure, distribution, and demand balance.",
    disciplines: ["steam"],
    matchKeywords: [
      "steam pressure",
      "steam distribution",
      "steam demand",
      "steam production",
      "header",
    ],
    primaryDiscipline: "steam",
    requiredSkill: "Steam System Operator",
    businessCategory: "steam",
  },
  {
    id: "address-tube-scaling",
    mergedTitle: "Address Tube Scaling Risk",
    mergedDescription:
      "Consolidated waterside scaling and heat transfer loss mitigation.",
    mergedAction:
      "Address tube scaling — verify water hardness, inspect waterside condition, plan chemical cleaning.",
    disciplines: ["water-treatment", "combustion"],
    matchKeywords: [
      "tube scaling",
      "scaling",
      "heat transfer",
      "hardness",
      "efficiency low",
    ],
    primaryDiscipline: "water-treatment",
    requiredSkill: "Reliability Engineer",
    businessCategory: "reliability",
  },
];

export const OWNER_ASSIGNMENT_REGISTRY: OwnerAssignmentRule[] = [
  {
    id: "owner-operator-p1",
    priorityLevels: ["P1"],
    disciplines: ["combustion", "steam", "feedwater"],
    matchKeywords: ["pressure", "pump", "valve", "control"],
    owner: "Operator",
    requiredSkill: "Licensed Boiler Operator",
  },
  {
    id: "owner-shift-leader-p1",
    priorityLevels: ["P1", "P2"],
    disciplines: ["combustion", "steam", "feedwater", "steam"],
    matchKeywords: ["instability", "critical", "immediate"],
    owner: "Shift Leader",
    requiredSkill: "Shift Supervisor",
  },
  {
    id: "owner-maintenance-p4",
    priorityLevels: ["P4", "P3"],
    disciplines: ["combustion", "feedwater", "steam"],
    matchKeywords: ["maintenance", "inspect", "repair", "replace", "cleaning"],
    owner: "Maintenance",
    requiredSkill: "Mechanical Maintenance",
  },
  {
    id: "owner-instrumentation",
    priorityLevels: ["P1", "P2", "P3"],
    disciplines: ["combustion", "water-treatment"],
    matchKeywords: ["analyzer", "transmitter", "instrument", "sensor", "calibration"],
    owner: "Instrumentation",
    requiredSkill: "Instrumentation Technician",
  },
  {
    id: "owner-water-treatment",
    priorityLevels: ["P1", "P2", "P3", "P4"],
    disciplines: ["water-treatment"],
    matchKeywords: [
      "conductivity",
      "hardness",
      "blowdown",
      "chemical",
      "softener",
      "resin",
      "deaerator",
    ],
    owner: "Water Treatment",
    requiredSkill: "Water Treatment Specialist",
  },
  {
    id: "owner-reliability",
    priorityLevels: ["P2", "P3", "P4"],
    disciplines: ["combustion", "water-treatment", "feedwater"],
    matchKeywords: ["scaling", "reliability", "root cause", "tube", "efficiency"],
    owner: "Reliability Engineer",
    requiredSkill: "Reliability Engineering",
  },
  {
    id: "owner-energy",
    priorityLevels: ["P2", "P3", "P4", "P6"],
    disciplines: ["combustion"],
    matchKeywords: ["fuel", "efficiency", "specific gas", "energy", "combustion"],
    owner: "Energy Engineer",
    requiredSkill: "Energy Engineering",
  },
  {
    id: "owner-utility-supervisor",
    priorityLevels: ["P2", "P3"],
    disciplines: ["combustion", "feedwater", "steam", "water-treatment"],
    matchKeywords: [],
    owner: "Utility Supervisor",
    requiredSkill: "Utility Operations",
  },
  {
    id: "owner-plant-manager",
    priorityLevels: ["P1"],
    disciplines: ["combustion", "feedwater", "steam", "water-treatment"],
    matchKeywords: ["production", "shutdown", "critical risk", "safety"],
    owner: "Plant Manager",
    requiredSkill: "Plant Management",
  },
];

export const ACTION_WINDOW_REGISTRY: ActionWindowRule[] = [
  { id: "win-p1-critical", priorityLevel: "P1", riskLevel: "critical", actionWindow: "Immediate", estimatedDuration: "30–60 minutes" },
  { id: "win-p1-high", priorityLevel: "P1", riskLevel: "high", actionWindow: "Within 2 Hours", estimatedDuration: "1–2 hours" },
  { id: "win-p1-medium", priorityLevel: "P1", riskLevel: "medium", actionWindow: "Within 2 Hours", estimatedDuration: "1–2 hours" },
  { id: "win-p2", priorityLevel: "P2", riskLevel: "high", actionWindow: "Today", estimatedDuration: "2–4 hours" },
  { id: "win-p2-medium", priorityLevel: "P2", riskLevel: "medium", actionWindow: "Today", estimatedDuration: "2–4 hours" },
  { id: "win-p3", priorityLevel: "P3", riskLevel: "medium", actionWindow: "Next Shift", estimatedDuration: "4–8 hours" },
  { id: "win-p3-low", priorityLevel: "P3", riskLevel: "low", actionWindow: "Next Shift", estimatedDuration: "4–8 hours" },
  { id: "win-p4", priorityLevel: "P4", riskLevel: "medium", actionWindow: "This Week", estimatedDuration: "1–2 days" },
  { id: "win-p4-shutdown", priorityLevel: "P4", riskLevel: "high", actionWindow: "Shutdown", estimatedDuration: "Planned outage" },
  { id: "win-p5", priorityLevel: "P5", riskLevel: "low", actionWindow: "Long Term", estimatedDuration: "Ongoing monitoring" },
  { id: "win-p6", priorityLevel: "P6", riskLevel: "low", actionWindow: "Long Term", estimatedDuration: "Future project" },
];

export const BUSINESS_CATEGORY_KEYWORDS: Record<
  BusinessPriorityCategory,
  string[]
> = {
  production: ["production", "capacity", "throughput", "output"],
  fuel: ["fuel", "gas", "specific gas", "combustion", "burner"],
  steam: ["steam", "pressure", "distribution", "header"],
  water: ["water", "condensate", "makeup", "feedwater"],
  chemical: ["chemical", "dosing", "conductivity", "blowdown", "treatment"],
  maintenance: ["maintenance", "inspect", "repair", "cleaning"],
  availability: ["availability", "pump", "instability", "downtime"],
  reliability: ["reliability", "scaling", "tube", "root cause"],
  safety: ["safety", "carbon monoxide", "co ", "oxygen", "deaerator"],
};

export const SIGNAL_SEVERITY_SCORES: Record<string, number> = {
  critical: 100,
  high: 75,
  medium: 50,
  low: 25,
  normal: 0,
  unknown: 10,
};

export const FORECAST_SEVERITY_SCORES: Record<string, number> = {
  "critical-risk": 100,
  degrading: 75,
  stable: 40,
  improving: 20,
};

export const TREND_SEVERITY_SCORES: Record<string, number> = {
  "rapid-decline": 100,
  declining: 75,
  stable: 40,
  improving: 20,
  recovered: 15,
  unknown: 30,
};

export const HEALTH_STATUS_SCORES: Record<string, number> = {
  critical: 100,
  warning: 80,
  attention: 60,
  healthy: 30,
  excellent: 10,
};

export const RISK_LEVEL_SCORES: Record<string, number> = {
  critical: 100,
  high: 75,
  medium: 50,
  low: 20,
};

export function getMergeGroupByKeyword(
  text: string
): OperationalMergeGroup | undefined {
  const lower = text.toLowerCase();
  return OPERATIONAL_MERGE_REGISTRY.find((group) =>
    group.matchKeywords.some((kw) => lower.includes(kw))
  );
}

export function getRankingWeights(): RankingFactorWeights {
  return { ...RANKING_FACTOR_WEIGHTS };
}
