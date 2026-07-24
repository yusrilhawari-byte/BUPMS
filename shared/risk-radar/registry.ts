/**
 * Risk Radar registry.
 * ALL thresholds, severity, probability, time windows, owners — engine reads registry only.
 */

import type {
  EmergingRisk,
  EmergingScoreWeights,
  OverallRiskLevelRule,
  OwnerRule,
  ProbabilityRule,
  RadarProbability,
  RadarRiskLevel,
  RadarSeverity,
  RadarTimeWindow,
  RiskPatternRule,
  SeverityMappingRule,
  TimeWindowRule,
} from "./types";

export const EMERGING_SCORE_WEIGHTS: EmergingScoreWeights = {
  severity: 0.35,
  probability: 0.3,
  confidence: 0.15,
  timelineTrend: 0.1,
  forecast: 0.1,
};

export const SEVERITY_SCORES: Record<RadarSeverity, number> = {
  low: 25,
  medium: 50,
  high: 75,
  critical: 95,
};

export const PROBABILITY_SCORES: Record<RadarProbability, number> = {
  unlikely: 20,
  possible: 45,
  likely: 70,
  "very-likely": 90,
};

export const TREND_PROBABILITY_SCORES: Record<string, number> = {
  "rapid-decline": 90,
  declining: 75,
  stable: 40,
  improving: 20,
  recovered: 15,
  unknown: 35,
};

export const FORECAST_PROBABILITY_SCORES: Record<string, number> = {
  "critical-risk": 95,
  degrading: 80,
  stable: 40,
  improving: 20,
};

export const SEVERITY_MAPPING_REGISTRY: SeverityMappingRule[] = [
  { id: "sev-critical", sourceSeverity: "critical", radarSeverity: "critical" },
  { id: "sev-high", sourceSeverity: "high", radarSeverity: "high" },
  { id: "sev-medium", sourceSeverity: "medium", radarSeverity: "medium" },
  { id: "sev-low", sourceSeverity: "low", radarSeverity: "low" },
  { id: "sev-normal", sourceSeverity: "normal", radarSeverity: "low" },
];

export const PROBABILITY_RULE_REGISTRY: ProbabilityRule[] = [
  {
    id: "prob-very-likely",
    trendDirections: ["rapid-decline"],
    forecastStatuses: ["critical-risk"],
    situationTypes: ["Emergency", "Critical", "High Risk"],
    probability: "very-likely",
    priority: 100,
  },
  {
    id: "prob-likely-degrading",
    trendDirections: ["declining", "rapid-decline"],
    forecastStatuses: ["degrading", "critical-risk"],
    situationTypes: ["Degrading", "High Risk", "Attention Required"],
    probability: "likely",
    priority: 80,
  },
  {
    id: "prob-likely-attention",
    trendDirections: ["declining"],
    forecastStatuses: ["degrading"],
    situationTypes: ["Attention Required", "Warning"],
    probability: "likely",
    priority: 70,
  },
  {
    id: "prob-possible",
    trendDirections: ["stable", "unknown"],
    forecastStatuses: ["stable", "degrading"],
    situationTypes: ["Attention Required", "Stable With Opportunity"],
    probability: "possible",
    priority: 50,
  },
  {
    id: "prob-unlikely",
    trendDirections: ["stable", "improving", "recovered"],
    forecastStatuses: ["stable", "improving"],
    situationTypes: ["Stable", "Recovering", "Stable With Opportunity"],
    probability: "unlikely",
    priority: 10,
  },
];

export const TIME_WINDOW_REGISTRY: TimeWindowRule[] = [
  {
    id: "win-immediate",
    priorityLevels: ["P1"],
    actionCategories: ["immediate"],
    operationalStatuses: ["CRITICAL"],
    timeWindow: "Immediate",
    priority: 100,
  },
  {
    id: "win-today",
    priorityLevels: ["P1", "P2"],
    actionCategories: ["immediate", "today"],
    operationalStatuses: ["HIGH RISK", "WARNING"],
    timeWindow: "Today",
    priority: 90,
  },
  {
    id: "win-next-shift",
    priorityLevels: ["P2", "P3"],
    actionCategories: ["today", "next-shift"],
    operationalStatuses: ["ATTENTION", "WARNING"],
    timeWindow: "Next Shift",
    priority: 70,
  },
  {
    id: "win-24h",
    priorityLevels: ["P3"],
    actionCategories: ["next-shift"],
    operationalStatuses: ["ATTENTION"],
    timeWindow: "24 Hours",
    priority: 60,
  },
  {
    id: "win-3d",
    priorityLevels: ["P4"],
    actionCategories: ["maintenance"],
    operationalStatuses: ["NORMAL"],
    timeWindow: "3 Days",
    priority: 40,
  },
  {
    id: "win-7d",
    priorityLevels: ["P4", "P5"],
    actionCategories: ["maintenance", "observe"],
    operationalStatuses: ["NORMAL"],
    timeWindow: "7 Days",
    priority: 30,
  },
  {
    id: "win-30d",
    priorityLevels: ["P5", "P6"],
    actionCategories: ["observe", "future-improvement"],
    operationalStatuses: ["NORMAL"],
    timeWindow: "30 Days",
    priority: 10,
  },
];

export const OVERALL_RISK_LEVEL_REGISTRY: OverallRiskLevelRule[] = [
  {
    id: "level-critical",
    maxSeverity: "critical",
    maxProbability: "very-likely",
    situationTypes: ["Emergency", "Critical"],
    riskLevel: "Critical",
    priority: 100,
  },
  {
    id: "level-very-high",
    maxSeverity: "critical",
    maxProbability: "likely",
    situationTypes: ["High Risk", "Critical"],
    riskLevel: "Very High",
    priority: 90,
  },
  {
    id: "level-high",
    maxSeverity: "high",
    maxProbability: "likely",
    situationTypes: ["High Risk", "Degrading", "Attention Required"],
    riskLevel: "High",
    priority: 80,
  },
  {
    id: "level-moderate",
    maxSeverity: "medium",
    maxProbability: "possible",
    situationTypes: ["Attention Required", "Degrading"],
    riskLevel: "Moderate",
    priority: 60,
  },
  {
    id: "level-low",
    maxSeverity: "low",
    maxProbability: "possible",
    situationTypes: ["Stable With Opportunity", "Recovering"],
    riskLevel: "Low",
    priority: 30,
  },
  {
    id: "level-minimal",
    maxSeverity: "low",
    maxProbability: "unlikely",
    situationTypes: ["Stable", "Recovering"],
    riskLevel: "Minimal",
    priority: 10,
  },
];

export const RISK_PATTERN_REGISTRY: RiskPatternRule[] = [
  {
    id: "pattern-combustion-degrade",
    matchKeywords: ["combustion", "burner", "excess air", "specific gas"],
    sources: ["priority", "signal", "correlation"],
    title: "Combustion Degradation Risk",
    descriptionTemplate: "Emerging combustion risk — {context} with declining performance indicators.",
    baseSeverity: "high",
    baseProbability: "likely",
    discipline: "combustion",
    timeWindow: "Today",
    monitoringTemplate: "Monitor combustion efficiency and excess air trend",
  },
  {
    id: "pattern-feedwater-degrade",
    matchKeywords: ["feedwater", "condensate", "makeup", "conductivity"],
    sources: ["priority", "root-cause", "timeline"],
    title: "Feedwater System Risk",
    descriptionTemplate: "Emerging feedwater risk — {context} detected across decision layers.",
    baseSeverity: "high",
    baseProbability: "likely",
    discipline: "feedwater",
    timeWindow: "Next Shift",
    monitoringTemplate: "Monitor feedwater temperature and condensate return",
  },
  {
    id: "pattern-water-treatment",
    matchKeywords: ["hardness", "blowdown", "conductivity", "water treatment", "chemical"],
    sources: ["priority", "correlation", "signal"],
    title: "Water Treatment Risk",
    descriptionTemplate: "Emerging water chemistry risk — {context}.",
    baseSeverity: "medium",
    baseProbability: "possible",
    discipline: "water-treatment",
    timeWindow: "24 Hours",
    monitoringTemplate: "Monitor boiler conductivity and chemical program",
  },
  {
    id: "pattern-steam-system",
    matchKeywords: ["steam", "pressure", "distribution", "header"],
    sources: ["priority", "signal"],
    title: "Steam System Risk",
    descriptionTemplate: "Emerging steam system risk — {context}.",
    baseSeverity: "medium",
    baseProbability: "possible",
    discipline: "steam",
    timeWindow: "Next Shift",
    monitoringTemplate: "Monitor steam pressure and distribution stability",
  },
  {
    id: "pattern-forecast-degrade",
    matchKeywords: ["forecast", "degrading", "decline", "trend"],
    sources: ["forecast", "timeline", "situation"],
    title: "Forecast Degradation Risk",
    descriptionTemplate: "Predicted degradation risk — {context}.",
    baseSeverity: "medium",
    baseProbability: "likely",
    discipline: "plant",
    timeWindow: "3 Days",
    monitoringTemplate: "Monitor health trend and forecast trajectory",
  },
  {
    id: "pattern-reliability",
    matchKeywords: ["reliability", "scaling", "tube", "maintenance"],
    sources: ["priority", "root-cause"],
    title: "Reliability Risk",
    descriptionTemplate: "Emerging reliability risk — {context}.",
    baseSeverity: "high",
    baseProbability: "possible",
    discipline: "plant",
    timeWindow: "7 Days",
    monitoringTemplate: "Schedule reliability inspection per priority queue",
  },
];

export const OWNER_REGISTRY: OwnerRule[] = [
  { id: "owner-energy", disciplines: ["combustion"], matchKeywords: ["combustion", "fuel", "burner"], owner: "Energy Engineer" },
  { id: "owner-water", disciplines: ["water-treatment"], matchKeywords: ["water treatment", "chemical", "blowdown"], owner: "Water Treatment" },
  { id: "owner-operator", disciplines: ["steam"], matchKeywords: ["steam", "pressure"], owner: "Operator" },
  { id: "owner-maintenance", disciplines: ["plant"], matchKeywords: ["maintenance", "reliability"], owner: "Maintenance" },
  { id: "owner-supervisor", disciplines: ["feedwater"], matchKeywords: ["feedwater", "condensate"], owner: "Utility Supervisor" },
  { id: "owner-reliability", disciplines: ["plant"], matchKeywords: ["scaling", "tube"], owner: "Reliability Engineer" },
];

export const MONITORING_TEMPLATE_REGISTRY: Record<string, string> = {
  "pattern-combustion-degrade": "Monitor combustion efficiency and excess air trend",
  "pattern-feedwater-degrade": "Monitor feedwater temperature and condensate return",
  "pattern-water-treatment": "Monitor boiler conductivity and chemical program",
  "pattern-steam-system": "Monitor steam pressure and distribution stability",
  "pattern-forecast-degrade": "Monitor health trend and forecast trajectory",
  "pattern-reliability": "Schedule reliability inspection per priority queue",
  default: "Continue routine operational monitoring",
};

const SEVERITY_ORDER: RadarSeverity[] = ["low", "medium", "high", "critical"];
const PROBABILITY_ORDER: RadarProbability[] = ["unlikely", "possible", "likely", "very-likely"];
const RISK_LEVEL_ORDER: RadarRiskLevel[] = ["Minimal", "Low", "Moderate", "High", "Very High", "Critical"];

function matchesWildcard(values: string[], actual: string): boolean {
  return values.includes("*") || values.includes(actual);
}

export function mapSourceSeverity(source: string): RadarSeverity {
  const rule = SEVERITY_MAPPING_REGISTRY.find(
    (r) => r.sourceSeverity === source.toLowerCase()
  );
  return rule?.radarSeverity ?? "medium";
}

export function resolveProbability(
  trendDirection: string,
  forecastStatus: string,
  situation: string
): { probability: RadarProbability; ruleId: string } {
  const sorted = [...PROBABILITY_RULE_REGISTRY].sort((a, b) => b.priority - a.priority);
  for (const rule of sorted) {
    if (
      matchesWildcard(rule.trendDirections, trendDirection) &&
      matchesWildcard(rule.forecastStatuses, forecastStatus) &&
      rule.situationTypes.includes(situation)
    ) {
      return { probability: rule.probability, ruleId: rule.id };
    }
  }
  return { probability: "possible", ruleId: "prob-fallback" };
}

export function resolveTimeWindow(
  priorityLevel: string | null,
  actionCategory: string | null,
  operationalStatus: string
): { window: RadarTimeWindow; ruleId: string } {
  const sorted = [...TIME_WINDOW_REGISTRY].sort((a, b) => b.priority - a.priority);
  const pLevel = priorityLevel ?? "P6";
  const category = actionCategory ?? "observe";

  for (const rule of sorted) {
    if (
      matchesWildcard(rule.priorityLevels, pLevel) &&
      matchesWildcard(rule.actionCategories, category) &&
      matchesWildcard(rule.operationalStatuses, operationalStatus)
    ) {
      return { window: rule.timeWindow, ruleId: rule.id };
    }
  }
  return { window: "7 Days", ruleId: "win-fallback" };
}

export function resolveOverallRiskLevel(
  maxSeverity: RadarSeverity,
  maxProbability: RadarProbability,
  situation: string
): { level: RadarRiskLevel; ruleId: string } {
  const sorted = [...OVERALL_RISK_LEVEL_REGISTRY].sort((a, b) => b.priority - a.priority);
  for (const rule of sorted) {
    const sevIdx = SEVERITY_ORDER.indexOf(maxSeverity);
    const ruleSevIdx = SEVERITY_ORDER.indexOf(rule.maxSeverity);
    const probIdx = PROBABILITY_ORDER.indexOf(maxProbability);
    const ruleProbIdx = PROBABILITY_ORDER.indexOf(rule.maxProbability);

    if (
      sevIdx >= ruleSevIdx &&
      probIdx >= ruleProbIdx &&
      rule.situationTypes.includes(situation)
    ) {
      return { level: rule.riskLevel, ruleId: rule.id };
    }
  }
  return { level: "Moderate", ruleId: "level-fallback" };
}

export function severityToRiskLevel(severity: RadarSeverity): RadarRiskLevel {
  const map: Record<RadarSeverity, RadarRiskLevel> = {
    low: "Low",
    medium: "Moderate",
    high: "High",
    critical: "Critical",
  };
  return map[severity];
}

export function findRiskPattern(
  text: string,
  source: EmergingRisk["source"]
): RiskPatternRule | undefined {
  const lower = text.toLowerCase();
  return RISK_PATTERN_REGISTRY.find(
    (p) =>
      p.sources.includes(source) &&
      p.matchKeywords.some((kw) => lower.includes(kw))
  );
}

export function assignOwner(
  discipline: string,
  text: string
): string {
  const lower = text.toLowerCase();
  for (const rule of OWNER_REGISTRY) {
    if (
      rule.disciplines.includes(discipline) &&
      rule.matchKeywords.some((kw) => lower.includes(kw))
    ) {
      return rule.owner;
    }
  }
  for (const rule of OWNER_REGISTRY) {
    if (rule.matchKeywords.some((kw) => lower.includes(kw))) {
      return rule.owner;
    }
  }
  return "Utility Supervisor";
}

export function getMonitoringTemplate(ruleId: string | null): string {
  if (ruleId && MONITORING_TEMPLATE_REGISTRY[ruleId]) {
    return MONITORING_TEMPLATE_REGISTRY[ruleId];
  }
  return MONITORING_TEMPLATE_REGISTRY.default;
}

export function escalateSeverity(a: RadarSeverity, b: RadarSeverity): RadarSeverity {
  return SEVERITY_ORDER[Math.max(SEVERITY_ORDER.indexOf(a), SEVERITY_ORDER.indexOf(b))];
}

export function escalateProbability(a: RadarProbability, b: RadarProbability): RadarProbability {
  return PROBABILITY_ORDER[Math.max(PROBABILITY_ORDER.indexOf(a), PROBABILITY_ORDER.indexOf(b))];
}

export function escalateRiskLevel(a: RadarRiskLevel, b: RadarRiskLevel): RadarRiskLevel {
  return RISK_LEVEL_ORDER[Math.max(RISK_LEVEL_ORDER.indexOf(a), RISK_LEVEL_ORDER.indexOf(b))];
}

export function getScoreWeights(): EmergingScoreWeights {
  return { ...EMERGING_SCORE_WEIGHTS };
}
