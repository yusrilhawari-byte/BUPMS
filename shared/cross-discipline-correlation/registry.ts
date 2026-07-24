/**
 * Cross Discipline Correlation rule registry.
 * Single source of truth — no hardcoded rules in engine.
 */

import type { CrossDisciplineCorrelationRule } from "./types";

export const CROSS_DISCIPLINE_CORRELATION_REGISTRY: CrossDisciplineCorrelationRule[] =
  [
    {
      id: "heat-transfer-loss",
      title: "Heat Transfer Loss",
      description:
        "High water hardness combined with elevated stack loss indicates heat transfer degradation from scaling and flue gas losses.",
      priority: 1,
      requiredDisciplines: ["water-treatment", "combustion"],
      requiredCapabilities: ["water-hardness", "stack-loss"],
      requiredSignals: ["hardness-breakthrough", "stack-loss"],
      requiredKPIs: ["water-hardness", "stack-loss", "boiler-efficiency"],
      evaluationFunction: "evalHeatTransferLoss",
      businessImpactType: "fuel-efficiency",
      recommendationGroup: "water-combustion",
      publishedSignalCode: "heat-transfer-loss",
      rootCauseLabel: "Heat Transfer Loss",
      strength: "strong",
    },
    {
      id: "fuel-waste",
      title: "Fuel Waste",
      description:
        "Elevated specific gas consumption with low steam production indicates fuel waste without proportional steam output.",
      priority: 2,
      requiredDisciplines: ["combustion", "steam"],
      requiredCapabilities: ["specific-gas", "steam-production"],
      requiredSignals: ["specific-gas", "steam-production-low"],
      requiredKPIs: ["specific-gas", "steam-production", "fuel-cost-impact"],
      evaluationFunction: "evalFuelWaste",
      businessImpactType: "fuel-cost",
      recommendationGroup: "combustion-steam",
      publishedSignalCode: "fuel-waste",
      rootCauseLabel: "Fuel Waste",
      strength: "strong",
    },
    {
      id: "steam-distribution-problem",
      title: "Steam Distribution Problem",
      description:
        "Low steam pressure with healthy feedwater indicates a steam-side distribution restriction, not feedwater supply issue.",
      priority: 3,
      requiredDisciplines: ["steam", "feedwater"],
      requiredCapabilities: ["steam-pressure"],
      requiredSignals: ["steam-pressure-low"],
      requiredKPIs: ["steam-pressure", "steam-header", "steam-distribution"],
      evaluationFunction: "evalSteamDistributionProblem",
      businessImpactType: "steam-availability",
      recommendationGroup: "steam-distribution",
      publishedSignalCode: "steam-distribution-loss",
      rootCauseLabel: "Steam Distribution Problem",
      strength: "strong",
    },
    {
      id: "tube-scaling",
      title: "Tube Scaling",
      description:
        "Low boiler efficiency with high water hardness indicates tube scaling reducing heat transfer.",
      priority: 2,
      requiredDisciplines: ["combustion", "water-treatment"],
      requiredCapabilities: ["boiler-efficiency", "water-hardness"],
      requiredSignals: ["hardness-breakthrough"],
      requiredKPIs: ["boiler-efficiency", "water-hardness"],
      evaluationFunction: "evalTubeScaling",
      businessImpactType: "reliability",
      recommendationGroup: "water-combustion",
      publishedSignalCode: "tube-scaling",
      rootCauseLabel: "Tube Scaling",
      strength: "strong",
    },
    {
      id: "blowdown-optimization-required",
      title: "Blowdown Optimization Required",
      description:
        "High boiler conductivity with insufficient blowdown indicates solids concentration risk.",
      priority: 4,
      requiredDisciplines: ["water-treatment"],
      requiredCapabilities: ["conductivity-management", "blowdown-optimization"],
      requiredSignals: ["conductivity-high", "blowdown-low"],
      requiredKPIs: ["boiler-conductivity", "blowdown-performance"],
      evaluationFunction: "evalBlowdownOptimizationRequired",
      businessImpactType: "water-energy",
      recommendationGroup: "water-treatment",
      publishedSignalCode: "cross-warning",
      rootCauseLabel: "Blowdown Optimization Required",
      strength: "strong",
    },
    {
      id: "poor-deaeration",
      title: "Poor Deaeration",
      description:
        "High dissolved oxygen with elevated chemical consumption indicates deaerator ineffectiveness.",
      priority: 3,
      requiredDisciplines: ["water-treatment"],
      requiredCapabilities: ["deaerator-water-quality", "chemical-dosing"],
      requiredSignals: ["oxygen-high", "chemical-overdose"],
      requiredKPIs: ["deaerator-water-quality", "chemical-dosing-health"],
      evaluationFunction: "evalPoorDeaeration",
      businessImpactType: "corrosion",
      recommendationGroup: "water-treatment",
      publishedSignalCode: "poor-deaeration",
      rootCauseLabel: "Poor Deaeration",
      strength: "strong",
    },
    {
      id: "condensate-recovery-loss",
      title: "Condensate Recovery Loss",
      description:
        "Low condensate return with high makeup water dependency indicates condensate system losses.",
      priority: 5,
      requiredDisciplines: ["feedwater"],
      requiredCapabilities: ["condensate-return", "makeup-water-ratio"],
      requiredSignals: ["condensate-return"],
      requiredKPIs: ["condensate-return", "makeup-water-ratio", "water-cost-impact"],
      evaluationFunction: "evalCondensateRecoveryLoss",
      businessImpactType: "water-cost",
      recommendationGroup: "feedwater",
      publishedSignalCode: "condensate-loss",
      rootCauseLabel: "Condensate Recovery Loss",
      strength: "medium",
    },
    {
      id: "water-side-problem",
      title: "Water Side Problem",
      description:
        "Healthy burner with low boiler efficiency isolates degradation to the water side.",
      priority: 4,
      requiredDisciplines: ["combustion", "water-treatment"],
      requiredCapabilities: ["burner-performance", "boiler-efficiency"],
      requiredSignals: [],
      requiredKPIs: ["boiler-efficiency", "burner-performance", "water-treatment-health"],
      evaluationFunction: "evalWaterSideProblem",
      businessImpactType: "efficiency",
      recommendationGroup: "diagnostic",
      publishedSignalCode: "cross-root-cause",
      rootCauseLabel: "Water Side Problem",
      strength: "medium",
    },
    {
      id: "combustion-side-problem",
      title: "Combustion Side Problem",
      description:
        "Healthy water treatment with low boiler efficiency isolates degradation to the combustion side.",
      priority: 4,
      requiredDisciplines: ["combustion", "water-treatment"],
      requiredCapabilities: ["boiler-efficiency"],
      requiredSignals: [],
      requiredKPIs: ["boiler-efficiency", "combustion-efficiency", "water-treatment-health"],
      evaluationFunction: "evalCombustionSideProblem",
      businessImpactType: "efficiency",
      recommendationGroup: "diagnostic",
      publishedSignalCode: "cross-root-cause",
      rootCauseLabel: "Combustion Side Problem",
      strength: "medium",
    },
    {
      id: "combustion-optimization-required",
      title: "Combustion Optimization Required",
      description:
        "Healthy steam system with elevated specific gas consumption indicates combustion tuning opportunity.",
      priority: 5,
      requiredDisciplines: ["combustion", "steam"],
      requiredCapabilities: ["specific-gas"],
      requiredSignals: [],
      requiredKPIs: ["specific-gas", "combustion-efficiency", "steam-production"],
      evaluationFunction: "evalCombustionOptimizationRequired",
      businessImpactType: "fuel-cost",
      recommendationGroup: "combustion-steam",
      publishedSignalCode: "fuel-waste",
      rootCauseLabel: "Combustion Optimization Required",
      strength: "medium",
    },
  ];

export function getCorrelationRuleById(
  id: string
): CrossDisciplineCorrelationRule | undefined {
  return CROSS_DISCIPLINE_CORRELATION_REGISTRY.find((r) => r.id === id);
}

export function getRulesByDiscipline(
  disciplineId: string
): CrossDisciplineCorrelationRule[] {
  return CROSS_DISCIPLINE_CORRELATION_REGISTRY.filter((r) =>
    r.requiredDisciplines.includes(disciplineId as CrossDisciplineCorrelationRule["requiredDisciplines"][number])
  );
}

export function getRulesByRecommendationGroup(
  group: string
): CrossDisciplineCorrelationRule[] {
  return CROSS_DISCIPLINE_CORRELATION_REGISTRY.filter(
    (r) => r.recommendationGroup === group
  );
}
