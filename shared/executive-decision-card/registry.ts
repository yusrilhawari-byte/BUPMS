/**
 * Executive Decision Card registry.
 * ALL status rules, headline templates, summary sections — no hardcoded logic in engine.
 */

import type {
  ExecutiveStatus,
  ExecutiveStatusRule,
  HeadlineTemplate,
  SummarySectionTemplate,
} from "./types";

export const EXECUTIVE_STATUS_REGISTRY: ExecutiveStatusRule[] = [
  {
    id: "status-critical",
    operationalStatuses: ["CRITICAL"],
    healthStatuses: ["critical", "warning", "attention", "healthy", "excellent"],
    trendDirections: ["*"],
    forecastStatuses: ["*"],
    executiveStatus: "CRITICAL",
    priority: 100,
  },
  {
    id: "status-high-risk",
    operationalStatuses: ["HIGH RISK"],
    healthStatuses: ["*"],
    trendDirections: ["*"],
    forecastStatuses: ["*"],
    executiveStatus: "HIGH RISK",
    priority: 90,
  },
  {
    id: "status-warning-health",
    operationalStatuses: ["NORMAL", "ATTENTION", "WARNING"],
    healthStatuses: ["critical", "warning"],
    trendDirections: ["*"],
    forecastStatuses: ["*"],
    executiveStatus: "WARNING",
    priority: 85,
  },
  {
    id: "status-warning-ops",
    operationalStatuses: ["WARNING"],
    healthStatuses: ["*"],
    trendDirections: ["*"],
    forecastStatuses: ["*"],
    executiveStatus: "WARNING",
    priority: 80,
  },
  {
    id: "status-attention-trend",
    operationalStatuses: ["NORMAL", "ATTENTION"],
    healthStatuses: ["*"],
    trendDirections: ["declining", "rapid-decline"],
    forecastStatuses: ["*"],
    executiveStatus: "ATTENTION",
    priority: 75,
  },
  {
    id: "status-attention-forecast",
    operationalStatuses: ["NORMAL", "ATTENTION"],
    healthStatuses: ["*"],
    trendDirections: ["*"],
    forecastStatuses: ["degrading", "critical-risk"],
    executiveStatus: "ATTENTION",
    priority: 70,
  },
  {
    id: "status-attention-ops",
    operationalStatuses: ["ATTENTION"],
    healthStatuses: ["*"],
    trendDirections: ["*"],
    forecastStatuses: ["*"],
    executiveStatus: "ATTENTION",
    priority: 65,
  },
  {
    id: "status-attention-health",
    operationalStatuses: ["NORMAL"],
    healthStatuses: ["attention"],
    trendDirections: ["*"],
    forecastStatuses: ["*"],
    executiveStatus: "ATTENTION",
    priority: 60,
  },
  {
    id: "status-good",
    operationalStatuses: ["NORMAL"],
    healthStatuses: ["excellent", "healthy"],
    trendDirections: ["improving", "stable", "recovered"],
    forecastStatuses: ["improving", "stable"],
    executiveStatus: "GOOD",
    priority: 50,
  },
  {
    id: "status-normal",
    operationalStatuses: ["NORMAL"],
    healthStatuses: ["*"],
    trendDirections: ["*"],
    forecastStatuses: ["*"],
    executiveStatus: "NORMAL",
    priority: 10,
  },
];

export const HEADLINE_TEMPLATE_REGISTRY: HeadlineTemplate[] = [
  {
    id: "headline-critical",
    executiveStatuses: ["CRITICAL"],
    dominantFactor: "priority",
    template: "Boiler requires immediate attention — {topPriority}.",
    priority: 100,
  },
  {
    id: "headline-high-risk",
    executiveStatuses: ["HIGH RISK"],
    dominantFactor: "risk",
    template: "Boiler at high operational risk — {topRisk} requires action.",
    priority: 90,
  },
  {
    id: "headline-warning",
    executiveStatuses: ["WARNING"],
    dominantFactor: "priority",
    template: "Boiler health warning — {topPriority} needs attention.",
    priority: 80,
  },
  {
    id: "headline-attention-trend",
    executiveStatuses: ["ATTENTION"],
    dominantFactor: "trend",
    template: "Boiler remains stable but {trendLabel} requires attention.",
    priority: 75,
  },
  {
    id: "headline-attention-root",
    executiveStatuses: ["ATTENTION"],
    dominantFactor: "risk",
    template: "Boiler requires attention — {topRootCause} identified.",
    priority: 70,
  },
  {
    id: "headline-good-opportunity",
    executiveStatuses: ["GOOD", "NORMAL"],
    dominantFactor: "opportunity",
    template: "Boiler operating normally with {topOpportunity} opportunity.",
    priority: 60,
  },
  {
    id: "headline-good-stable",
    executiveStatuses: ["GOOD"],
    dominantFactor: "stable",
    template: "Boiler operating well at {healthScore}/100 health with stable trend.",
    priority: 50,
  },
  {
    id: "headline-normal",
    executiveStatuses: ["NORMAL"],
    dominantFactor: "stable",
    template: "Boiler operating normally at {healthScore}/100 health.",
    priority: 10,
  },
];

export const SUMMARY_SECTION_REGISTRY: SummarySectionTemplate[] = [
  {
    id: "summary-health",
    section: "health",
    template: "{boilerName} health index is {healthScore}/100 ({healthStatus}).",
    includeWhen: ["NORMAL", "GOOD", "ATTENTION", "WARNING", "HIGH RISK", "CRITICAL"],
  },
  {
    id: "summary-priority",
    section: "priority",
    template: "Top operational priority: {topPriority}. Recommended action: {topAction}.",
    includeWhen: ["ATTENTION", "WARNING", "HIGH RISK", "CRITICAL"],
  },
  {
    id: "summary-opportunity",
    section: "opportunity",
    template: "Largest optimization opportunity: {topOpportunity}.",
    includeWhen: ["NORMAL", "GOOD", "ATTENTION"],
  },
  {
    id: "summary-trend",
    section: "trend",
    template: "Health trend: {trendLabel} ({trendDirection}).",
    includeWhen: ["ATTENTION", "WARNING", "HIGH RISK", "CRITICAL", "NORMAL", "GOOD"],
  },
  {
    id: "summary-forecast",
    section: "forecast",
    template: "Forecast outlook: {forecastInterpretation}.",
    includeWhen: ["ATTENTION", "WARNING", "HIGH RISK", "CRITICAL", "NORMAL", "GOOD"],
  },
  {
    id: "summary-business",
    section: "business",
    template: "Business impact: {topBusinessImpact}.",
    includeWhen: ["ATTENTION", "WARNING", "HIGH RISK", "CRITICAL", "NORMAL", "GOOD"],
  },
  {
    id: "summary-action",
    section: "action",
    template: "Today's focus: {topAction} — assigned to {topOwner} ({actionWindow}).",
    includeWhen: ["NORMAL", "GOOD", "ATTENTION", "WARNING", "HIGH RISK", "CRITICAL"],
  },
];

export const CONFIDENCE_WEIGHTS = {
  health: 0.25,
  operational: 0.3,
  opportunity: 0.15,
  rootCause: 0.15,
  timeline: 0.15,
} as const;

export const MAX_SUMMARY_WORDS = 200;

export const KEY_SIGNAL_LIMIT = 6;
export const TOP_RECOMMENDATION_LIMIT = 5;
export const TOP_OPPORTUNITY_LIMIT = 5;
export const TOP_EVIDENCE_LIMIT = 8;

function matchesWildcard(
  ruleValues: string[],
  actual: string
): boolean {
  return ruleValues.includes("*") || ruleValues.includes(actual);
}

export function resolveExecutiveStatus(
  operationalStatus: string,
  healthStatus: string,
  trendDirection: string,
  forecastStatus: string
): { status: ExecutiveStatus; ruleId: string } {
  const sorted = [...EXECUTIVE_STATUS_REGISTRY].sort(
    (a, b) => b.priority - a.priority
  );

  for (const rule of sorted) {
    if (
      matchesWildcard(rule.operationalStatuses, operationalStatus) &&
      matchesWildcard(rule.healthStatuses, healthStatus) &&
      matchesWildcard(rule.trendDirections, trendDirection) &&
      matchesWildcard(rule.forecastStatuses, forecastStatus)
    ) {
      return { status: rule.executiveStatus, ruleId: rule.id };
    }
  }

  return { status: "NORMAL", ruleId: "status-normal-fallback" };
}

export function selectHeadlineTemplate(
  executiveStatus: ExecutiveStatus,
  hasOpportunity: boolean,
  hasPriority: boolean,
  hasTrendIssue: boolean
): HeadlineTemplate {
  const candidates = HEADLINE_TEMPLATE_REGISTRY.filter((t) =>
    t.executiveStatuses.includes(executiveStatus)
  ).sort((a, b) => b.priority - a.priority);

  if (hasPriority && (executiveStatus === "CRITICAL" || executiveStatus === "HIGH RISK" || executiveStatus === "WARNING")) {
    const priority = candidates.find((t) => t.dominantFactor === "priority");
    if (priority) return priority;
  }

  if (hasTrendIssue && executiveStatus === "ATTENTION") {
    const trend = candidates.find((t) => t.dominantFactor === "trend");
    if (trend) return trend;
  }

  if (hasOpportunity && (executiveStatus === "GOOD" || executiveStatus === "NORMAL")) {
    const opp = candidates.find((t) => t.dominantFactor === "opportunity");
    if (opp) return opp;
  }

  return candidates[0] ?? HEADLINE_TEMPLATE_REGISTRY[HEADLINE_TEMPLATE_REGISTRY.length - 1];
}

export function getSummarySections(
  executiveStatus: ExecutiveStatus
): SummarySectionTemplate[] {
  return SUMMARY_SECTION_REGISTRY.filter((s) =>
    s.includeWhen.includes(executiveStatus)
  );
}
