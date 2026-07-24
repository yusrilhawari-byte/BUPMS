/**
 * Action Center registry.
 * ALL rankings, merge groups, owners, windows — engine reads registry only.
 */

import type {
  ActionMergeGroup,
  ActionOwnerRule,
  ActionRankingWeights,
  ActionType,
  ActionTypeMappingRule,
  ActionWindowRule,
  ExecutionWindow,
} from "./types";

export const ACTION_RANKING_WEIGHTS: ActionRankingWeights = {
  priorityScore: 0.3,
  riskScore: 0.22,
  opportunityScore: 0.12,
  confidence: 0.12,
  businessImpact: 0.14,
  urgency: 0.1,
};

export const PRIORITY_SCORE_MAP: Record<string, number> = {
  P1: 100,
  P2: 85,
  P3: 70,
  P4: 55,
  P5: 40,
  P6: 25,
  immediate: 100,
  today: 85,
  "next-shift": 70,
  maintenance: 55,
  observe: 40,
  "future-improvement": 25,
};

export const ACTION_MERGE_REGISTRY: ActionMergeGroup[] = [
  {
    id: "merge-combustion-tune",
    mergedTitle: "Optimize Burner Combustion",
    mergedDescription:
      "Consolidated combustion tuning action from priority and risk layers.",
    mergedAction:
      "Optimize burner combustion — tune excess air, verify burner performance, confirm specific gas target.",
    matchKeywords: ["combustion", "burner", "excess air", "specific gas", "optimize burner"],
    primaryDiscipline: "combustion",
    actionType: "Today",
  },
  {
    id: "merge-condensate-recovery",
    mergedTitle: "Restore Condensate Recovery",
    mergedDescription:
      "Consolidated condensate recovery action from priority and risk layers.",
    mergedAction:
      "Restore condensate recovery — survey traps, verify return flow, reduce makeup water.",
    matchKeywords: ["condensate", "recovery", "makeup water", "return"],
    primaryDiscipline: "feedwater",
    actionType: "Next Shift",
  },
  {
    id: "merge-water-treatment",
    mergedTitle: "Address Water Treatment Issue",
    mergedDescription:
      "Consolidated water treatment action from priority and monitoring layers.",
    mergedAction:
      "Address water treatment condition — verify conductivity, chemical program, and blowdown rate.",
    matchKeywords: ["hardness", "blowdown", "conductivity", "water treatment", "resin"],
    primaryDiscipline: "water-treatment",
    actionType: "Today",
  },
  {
    id: "merge-monitoring-trend",
    mergedTitle: "Monitor Health Trend",
    mergedDescription:
      "Consolidated monitoring action for declining health trend.",
    mergedAction:
      "Monitor health trend — verify discipline scores and investigate degradation drivers.",
    matchKeywords: ["health trend", "degradation", "declining", "monitor health"],
    primaryDiscipline: "plant",
    actionType: "Monitoring",
  },
];

export const ACTION_OWNER_REGISTRY: ActionOwnerRule[] = [
  {
    id: "owner-energy",
    actionTypes: ["Immediate", "Today", "Inspection"],
    disciplines: ["combustion"],
    matchKeywords: ["combustion", "fuel", "burner", "excess air"],
    owner: "Energy Engineer",
  },
  {
    id: "owner-water",
    actionTypes: ["Today", "Next Shift", "Inspection"],
    disciplines: ["water-treatment"],
    matchKeywords: ["water treatment", "chemical", "blowdown", "hardness"],
    owner: "Water Treatment",
  },
  {
    id: "owner-operator",
    actionTypes: ["Immediate", "Today", "Next Shift"],
    disciplines: ["steam"],
    matchKeywords: ["steam", "pressure", "header"],
    owner: "Operator",
  },
  {
    id: "owner-maintenance",
    actionTypes: ["Maintenance", "Inspection", "Shutdown Preparation"],
    disciplines: ["plant", "combustion", "feedwater"],
    matchKeywords: ["maintenance", "inspect", "shutdown"],
    owner: "Maintenance",
  },
  {
    id: "owner-supervisor",
    actionTypes: ["Planned", "Monitoring"],
    disciplines: ["feedwater", "plant"],
    matchKeywords: ["condensate", "feedwater", "monitor"],
    owner: "Utility Supervisor",
  },
  {
    id: "owner-reliability",
    actionTypes: ["Inspection", "Maintenance"],
    disciplines: ["plant"],
    matchKeywords: ["reliability", "scaling", "tube"],
    owner: "Reliability Engineer",
  },
];

export const EXECUTION_WINDOW_REGISTRY: ActionWindowRule[] = [
  { id: "win-immediate", actionType: "Immediate", sourcePriority: ["P1", "immediate"], executionWindow: "Immediate", priority: 100 },
  { id: "win-today", actionType: "Today", sourcePriority: ["P1", "P2", "today"], executionWindow: "Today", priority: 90 },
  { id: "win-next-shift", actionType: "Next Shift", sourcePriority: ["P2", "P3", "next-shift"], executionWindow: "Next Shift", priority: 80 },
  { id: "win-planned", actionType: "Planned", sourcePriority: ["P4", "P5"], executionWindow: "This Week", priority: 60 },
  { id: "win-monitoring", actionType: "Monitoring", sourcePriority: ["P5", "observe"], executionWindow: "This Week", priority: 50 },
  { id: "win-optimization", actionType: "Optimization", sourcePriority: ["P5", "P6"], executionWindow: "Long Term", priority: 40 },
  { id: "win-maintenance", actionType: "Maintenance", sourcePriority: ["P4", "maintenance"], executionWindow: "Shutdown", priority: 70 },
  { id: "win-inspection", actionType: "Inspection", sourcePriority: ["P3", "P4"], executionWindow: "This Week", priority: 55 },
  { id: "win-shutdown", actionType: "Shutdown Preparation", sourcePriority: ["P4"], executionWindow: "Shutdown", priority: 65 },
];

export const ACTION_TYPE_MAPPING_REGISTRY: ActionTypeMappingRule[] = [
  { id: "type-immediate", sourceCategories: ["immediate"], matchKeywords: ["immediate", "critical"], actionType: "Immediate" },
  { id: "type-today", sourceCategories: ["today"], matchKeywords: ["today", "p2"], actionType: "Today" },
  { id: "type-next-shift", sourceCategories: ["next-shift"], matchKeywords: ["next shift", "shift"], actionType: "Next Shift" },
  { id: "type-maintenance", sourceCategories: ["maintenance"], matchKeywords: ["maintenance", "preventive", "inspect"], actionType: "Maintenance" },
  { id: "type-monitoring", sourceCategories: ["observe"], matchKeywords: ["monitor", "watch", "observe"], actionType: "Monitoring" },
  { id: "type-optimization", sourceCategories: ["future-improvement"], matchKeywords: ["optimize", "opportunity", "improve"], actionType: "Optimization" },
  { id: "type-inspection", sourceCategories: ["maintenance"], matchKeywords: ["inspect", "survey", "verify"], actionType: "Inspection" },
  { id: "type-shutdown", sourceCategories: ["maintenance"], matchKeywords: ["shutdown"], actionType: "Shutdown Preparation" },
  { id: "type-planned", sourceCategories: ["observe", "future-improvement"], matchKeywords: ["planned", "schedule"], actionType: "Planned" },
];

export const STATUS_RULES: Array<{
  operationalStatuses: string[];
  riskLevels: string[];
  status: import("./types").ActionCenterStatus;
  priority: number;
}> = [
  { operationalStatuses: ["CRITICAL"], riskLevels: ["Critical", "Very High"], status: "CRITICAL", priority: 100 },
  { operationalStatuses: ["HIGH RISK"], riskLevels: ["High", "Very High", "Critical"], status: "HIGH LOAD", priority: 80 },
  { operationalStatuses: ["WARNING", "ATTENTION"], riskLevels: ["*"], status: "ACTIVE", priority: 60 },
  { operationalStatuses: ["NORMAL"], riskLevels: ["*"], status: "NORMAL", priority: 10 },
];

export const SCHEDULE_TEMPLATES: Record<ActionType, string> = {
  Immediate: "Execute during current shift — no delay",
  Today: "Complete before end of day shift",
  "Next Shift": "Assign to incoming shift handover",
  Planned: "Schedule within current week planning cycle",
  Monitoring: "Add to continuous monitoring checklist",
  Optimization: "Include in optimization review meeting",
  Inspection: "Schedule field inspection per procedure",
  Maintenance: "Create maintenance work order",
  "Shutdown Preparation": "Add to next shutdown preparation list",
};

export const TOP_ACTION_LIMIT = 10;
export const QUEUE_LIMIT = 50;

export function getMergeGroupByKeyword(text: string): ActionMergeGroup | undefined {
  const lower = text.toLowerCase();
  return ACTION_MERGE_REGISTRY.find((g) =>
    g.matchKeywords.some((kw) => lower.includes(kw))
  );
}

export function mapActionType(
  category: string,
  text: string
): ActionType {
  const lower = text.toLowerCase();
  for (const rule of ACTION_TYPE_MAPPING_REGISTRY) {
    if (
      rule.sourceCategories.includes(category) ||
      rule.matchKeywords.some((kw) => lower.includes(kw))
    ) {
      return rule.actionType;
    }
  }
  if (category === "immediate") return "Immediate";
  if (category === "today") return "Today";
  if (category === "next-shift") return "Next Shift";
  if (category === "maintenance") return "Maintenance";
  if (lower.includes("optim")) return "Optimization";
  if (lower.includes("monitor")) return "Monitoring";
  return "Planned";
}

export function resolveExecutionWindow(
  actionType: ActionType,
  sourcePriority: string
): ExecutionWindow {
  const matching = EXECUTION_WINDOW_REGISTRY.filter(
    (r) =>
      r.actionType === actionType &&
      r.sourcePriority.includes(sourcePriority)
  ).sort((a, b) => b.priority - a.priority);

  if (matching.length > 0) return matching[0].executionWindow;

  const fallback = EXECUTION_WINDOW_REGISTRY.filter(
    (r) => r.actionType === actionType
  ).sort((a, b) => b.priority - a.priority);

  return fallback[0]?.executionWindow ?? "This Week";
}

export function assignActionOwner(
  actionType: ActionType,
  discipline: string,
  text: string,
  existingOwner?: string
): string {
  if (existingOwner) return existingOwner;
  const lower = text.toLowerCase();
  for (const rule of ACTION_OWNER_REGISTRY) {
    if (
      rule.actionTypes.includes(actionType) &&
      (rule.disciplines.includes(discipline) ||
        rule.matchKeywords.some((kw) => lower.includes(kw)))
    ) {
      return rule.owner;
    }
  }
  return "Utility Supervisor";
}

export function resolveOverallStatus(
  operationalStatus: string,
  riskLevel: string
): import("./types").ActionCenterStatus {
  const sorted = [...STATUS_RULES].sort((a, b) => b.priority - a.priority);
  for (const rule of sorted) {
    const opsMatch =
      rule.operationalStatuses.includes(operationalStatus);
    const riskMatch =
      rule.riskLevels.includes("*") || rule.riskLevels.includes(riskLevel);
    if (opsMatch && riskMatch) return rule.status;
  }
  return "NORMAL";
}

export function getRankingWeights(): ActionRankingWeights {
  return { ...ACTION_RANKING_WEIGHTS };
}

export function getScheduleTemplate(actionType: ActionType): string {
  return SCHEDULE_TEMPLATES[actionType] ?? "Schedule per operations procedure";
}
