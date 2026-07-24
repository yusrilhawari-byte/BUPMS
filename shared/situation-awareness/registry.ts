/**
 * Situation Awareness registry.
 * ALL situation rules, awareness levels, stability, urgency — no hardcoded logic in engine.
 */

import type {
  AwarenessLevel,
  AwarenessLevelRule,
  OverallSituation,
  SituationRiskLevel,
  SituationRule,
  StabilityLevel,
  StabilityRule,
  UrgencyLevel,
  UrgencyRule,
} from "./types";

export const SITUATION_RULE_REGISTRY: SituationRule[] = [
  {
    id: "situation-emergency",
    executiveStatuses: ["CRITICAL"],
    operationalStatuses: ["CRITICAL"],
    trendDirections: ["*"],
    forecastStatuses: ["*"],
    requiresImmediateAction: true,
    hasOpportunity: "*",
    overallSituation: "Emergency",
    priority: 100,
  },
  {
    id: "situation-critical",
    executiveStatuses: ["CRITICAL"],
    operationalStatuses: ["*"],
    trendDirections: ["*"],
    forecastStatuses: ["*"],
    requiresImmediateAction: "*",
    hasOpportunity: "*",
    overallSituation: "Critical",
    priority: 95,
  },
  {
    id: "situation-high-risk",
    executiveStatuses: ["HIGH RISK"],
    operationalStatuses: ["HIGH RISK", "WARNING"],
    trendDirections: ["*"],
    forecastStatuses: ["*"],
    requiresImmediateAction: "*",
    hasOpportunity: "*",
    overallSituation: "High Risk",
    priority: 90,
  },
  {
    id: "situation-degrading",
    executiveStatuses: ["ATTENTION", "WARNING", "NORMAL", "GOOD"],
    operationalStatuses: ["*"],
    trendDirections: ["declining", "rapid-decline"],
    forecastStatuses: ["degrading", "critical-risk"],
    requiresImmediateAction: false,
    hasOpportunity: "*",
    overallSituation: "Degrading",
    priority: 80,
  },
  {
    id: "situation-recovering",
    executiveStatuses: ["*"],
    operationalStatuses: ["*"],
    trendDirections: ["improving", "recovered"],
    forecastStatuses: ["improving", "stable"],
    requiresImmediateAction: false,
    hasOpportunity: "*",
    overallSituation: "Recovering",
    priority: 75,
  },
  {
    id: "situation-attention",
    executiveStatuses: ["ATTENTION", "WARNING"],
    operationalStatuses: ["ATTENTION", "WARNING"],
    trendDirections: ["*"],
    forecastStatuses: ["*"],
    requiresImmediateAction: "*",
    hasOpportunity: "*",
    overallSituation: "Attention Required",
    priority: 70,
  },
  {
    id: "situation-stable-opportunity",
    executiveStatuses: ["NORMAL", "GOOD"],
    operationalStatuses: ["NORMAL"],
    trendDirections: ["stable", "improving", "recovered"],
    forecastStatuses: ["stable", "improving"],
    requiresImmediateAction: false,
    hasOpportunity: true,
    overallSituation: "Stable With Opportunity",
    priority: 60,
  },
  {
    id: "situation-stable",
    executiveStatuses: ["NORMAL", "GOOD"],
    operationalStatuses: ["NORMAL"],
    trendDirections: ["stable", "improving", "recovered", "unknown"],
    forecastStatuses: ["stable", "improving"],
    requiresImmediateAction: false,
    hasOpportunity: false,
    overallSituation: "Stable",
    priority: 10,
  },
];

export const AWARENESS_LEVEL_REGISTRY: AwarenessLevelRule[] = [
  {
    id: "awareness-very-high",
    overallSituations: ["Emergency", "Critical"],
    riskLevels: ["critical"],
    urgencyLevels: ["immediate", "high"],
    awarenessLevel: "VERY HIGH",
    priority: 100,
  },
  {
    id: "awareness-high",
    overallSituations: ["High Risk", "Degrading"],
    riskLevels: ["high", "critical"],
    urgencyLevels: ["high", "immediate", "medium"],
    awarenessLevel: "HIGH",
    priority: 80,
  },
  {
    id: "awareness-medium",
    overallSituations: ["Attention Required", "Recovering", "Stable With Opportunity"],
    riskLevels: ["medium", "high"],
    urgencyLevels: ["medium", "low", "high"],
    awarenessLevel: "MEDIUM",
    priority: 50,
  },
  {
    id: "awareness-low",
    overallSituations: ["Stable"],
    riskLevels: ["low", "medium"],
    urgencyLevels: ["none", "low"],
    awarenessLevel: "LOW",
    priority: 10,
  },
];

export const STABILITY_RULE_REGISTRY: StabilityRule[] = [
  {
    id: "stability-volatile",
    trendDirections: ["rapid-decline"],
    forecastStatuses: ["critical-risk"],
    healthStatuses: ["critical", "warning"],
    stability: "volatile",
    priority: 100,
  },
  {
    id: "stability-unstable",
    trendDirections: ["declining"],
    forecastStatuses: ["degrading", "critical-risk"],
    healthStatuses: ["*"],
    stability: "unstable",
    priority: 80,
  },
  {
    id: "stability-mostly",
    trendDirections: ["stable", "improving", "recovered"],
    forecastStatuses: ["stable", "degrading"],
    healthStatuses: ["attention", "healthy"],
    stability: "mostly-stable",
    priority: 50,
  },
  {
    id: "stability-stable",
    trendDirections: ["stable", "improving", "recovered"],
    forecastStatuses: ["stable", "improving"],
    healthStatuses: ["excellent", "healthy"],
    stability: "stable",
    priority: 10,
  },
];

export const URGENCY_RULE_REGISTRY: UrgencyRule[] = [
  {
    id: "urgency-immediate",
    operationalStatuses: ["CRITICAL"],
    priorityLevels: ["P1"],
    actionCategories: ["immediate"],
    urgency: "immediate",
    priority: 100,
  },
  {
    id: "urgency-high",
    operationalStatuses: ["HIGH RISK", "WARNING"],
    priorityLevels: ["P1", "P2"],
    actionCategories: ["immediate", "today"],
    urgency: "high",
    priority: 80,
  },
  {
    id: "urgency-medium",
    operationalStatuses: ["ATTENTION", "WARNING"],
    priorityLevels: ["P2", "P3"],
    actionCategories: ["today", "next-shift"],
    urgency: "medium",
    priority: 50,
  },
  {
    id: "urgency-low",
    operationalStatuses: ["NORMAL"],
    priorityLevels: ["P3", "P4", "P5"],
    actionCategories: ["next-shift", "maintenance", "observe"],
    urgency: "low",
    priority: 20,
  },
  {
    id: "urgency-none",
    operationalStatuses: ["NORMAL"],
    priorityLevels: ["P5", "P6"],
    actionCategories: ["observe", "future-improvement"],
    urgency: "none",
    priority: 10,
  },
];

export const RISK_LEVEL_MAP: Record<string, SituationRiskLevel> = {
  CRITICAL: "critical",
  "HIGH RISK": "high",
  WARNING: "high",
  ATTENTION: "medium",
  NORMAL: "low",
  GOOD: "low",
};

export const HEALTH_STATUS_RISK: Record<string, SituationRiskLevel> = {
  critical: "critical",
  warning: "high",
  attention: "medium",
  healthy: "low",
  excellent: "low",
};

export const SIGNAL_SEVERITY_ORDER = ["normal", "low", "medium", "high", "critical"] as const;

export const SYSTEM_SCORE_THRESHOLDS = {
  critical: 60,
  positive: 80,
  degrading: 75,
} as const;

export const KEY_SIGNAL_LIMIT = 8;
export const ATTENTION_AREA_LIMIT = 10;
export const MONITORING_LIMIT = 6;

function matchesWildcard(values: string[], actual: string): boolean {
  return values.includes("*") || values.includes(actual);
}

function matchesBool(rule: boolean | "*", actual: boolean): boolean {
  return rule === "*" || rule === actual;
}

export function resolveOverallSituation(
  executiveStatus: string,
  operationalStatus: string,
  trendDirection: string,
  forecastStatus: string,
  requiresImmediateAction: boolean,
  hasOpportunity: boolean
): { situation: OverallSituation; ruleId: string } {
  const sorted = [...SITUATION_RULE_REGISTRY].sort(
    (a, b) => b.priority - a.priority
  );

  for (const rule of sorted) {
    if (
      matchesWildcard(rule.executiveStatuses, executiveStatus) &&
      matchesWildcard(rule.operationalStatuses, operationalStatus) &&
      matchesWildcard(rule.trendDirections, trendDirection) &&
      matchesWildcard(rule.forecastStatuses, forecastStatus) &&
      matchesBool(rule.requiresImmediateAction, requiresImmediateAction) &&
      matchesBool(rule.hasOpportunity, hasOpportunity)
    ) {
      return { situation: rule.overallSituation, ruleId: rule.id };
    }
  }

  return { situation: "Stable", ruleId: "situation-stable-fallback" };
}

export function resolveAwarenessLevel(
  situation: OverallSituation,
  riskLevel: SituationRiskLevel,
  urgency: UrgencyLevel
): { level: AwarenessLevel; ruleId: string } {
  const sorted = [...AWARENESS_LEVEL_REGISTRY].sort(
    (a, b) => b.priority - a.priority
  );

  for (const rule of sorted) {
    if (
      rule.overallSituations.includes(situation) &&
      rule.riskLevels.includes(riskLevel) &&
      rule.urgencyLevels.includes(urgency)
    ) {
      return { level: rule.awarenessLevel, ruleId: rule.id };
    }
  }

  return { level: "MEDIUM", ruleId: "awareness-medium-fallback" };
}

export function resolveStability(
  trendDirection: string,
  forecastStatus: string,
  healthStatus: string
): { stability: StabilityLevel; ruleId: string } {
  const sorted = [...STABILITY_RULE_REGISTRY].sort(
    (a, b) => b.priority - a.priority
  );

  for (const rule of sorted) {
    if (
      matchesWildcard(rule.trendDirections, trendDirection) &&
      matchesWildcard(rule.forecastStatuses, forecastStatus) &&
      matchesWildcard(rule.healthStatuses, healthStatus)
    ) {
      return { stability: rule.stability, ruleId: rule.id };
    }
  }

  return { stability: "mostly-stable", ruleId: "stability-fallback" };
}

export function resolveUrgency(
  operationalStatus: string,
  priorityLevel: string | null,
  actionCategory: string | null
): { urgency: UrgencyLevel; ruleId: string } {
  const sorted = [...URGENCY_RULE_REGISTRY].sort(
    (a, b) => b.priority - a.priority
  );

  const pLevel = priorityLevel ?? "P6";
  const category = actionCategory ?? "observe";

  for (const rule of sorted) {
    if (
      matchesWildcard(rule.operationalStatuses, operationalStatus) &&
      matchesWildcard(rule.priorityLevels, pLevel) &&
      matchesWildcard(rule.actionCategories, category)
    ) {
      return { urgency: rule.urgency, ruleId: rule.id };
    }
  }

  return { urgency: "low", ruleId: "urgency-fallback" };
}

export function escalateRiskLevel(
  a: SituationRiskLevel,
  b: SituationRiskLevel
): SituationRiskLevel {
  const order: SituationRiskLevel[] = ["low", "medium", "high", "critical"];
  return order[Math.max(order.indexOf(a), order.indexOf(b))];
}
