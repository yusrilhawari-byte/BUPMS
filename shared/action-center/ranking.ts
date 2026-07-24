/**
 * Action ranking — registry-driven weights only.
 */

import {
  getRankingWeights,
  PRIORITY_SCORE_MAP,
} from "./registry";
import type { ActionCenterItem } from "./types";

const BUSINESS_SEVERITY_SCORE: Record<string, number> = {
  Critical: 95,
  High: 75,
  Moderate: 55,
  Low: 30,
};

const URGENCY_BY_TYPE: Record<string, number> = {
  Immediate: 100,
  Today: 85,
  "Next Shift": 70,
  Inspection: 60,
  Maintenance: 55,
  Planned: 45,
  Monitoring: 35,
  Optimization: 30,
  "Shutdown Preparation": 50,
};

const SOURCE_RISK_SCORE: Record<string, number> = {
  priority: 90,
  "risk-radar": 85,
  executive: 80,
  signal: 75,
  situation: 65,
  recommendation: 60,
  opportunity: 40,
  monitoring: 25,
};

export function calculateRankScore(item: ActionCenterItem): number {
  const weights = getRankingWeights();

  const priorityScore =
    PRIORITY_SCORE_MAP[item.priority] ??
    PRIORITY_SCORE_MAP[item.actionType.toLowerCase()] ??
    50;

  const riskScore = SOURCE_RISK_SCORE[item.source] ?? 50;
  const opportunityScore = item.source === "opportunity" ? 70 : 30;
  const businessScore = item.businessImpact
    ? BUSINESS_SEVERITY_SCORE[item.businessImpact.severityLabel] ?? 40
    : 30;
  const urgencyScore = URGENCY_BY_TYPE[item.actionType] ?? 40;

  const score =
    priorityScore * weights.priorityScore +
    riskScore * weights.riskScore +
    opportunityScore * weights.opportunityScore +
    item.confidence * weights.confidence +
    businessScore * weights.businessImpact +
    urgencyScore * weights.urgency;

  return Math.round(Math.max(0, Math.min(100, score)));
}

export function rankActions(items: ActionCenterItem[]): ActionCenterItem[] {
  return items
    .map((item) => ({
      ...item,
      rankScore: calculateRankScore(item),
    }))
    .sort((a, b) => b.rankScore - a.rankScore);
}

export function splitActionQueues(items: ActionCenterItem[]): {
  today: ActionCenterItem[];
  nextShift: ActionCenterItem[];
  scheduled: ActionCenterItem[];
  monitoring: ActionCenterItem[];
  optimization: ActionCenterItem[];
} {
  return {
    today: items.filter(
      (i) =>
        i.actionType === "Immediate" ||
        i.actionType === "Today" ||
        i.executionWindow === "Immediate" ||
        i.executionWindow === "Today"
    ),
    nextShift: items.filter(
      (i) =>
        i.actionType === "Next Shift" ||
        i.executionWindow === "Next Shift"
    ),
    scheduled: items.filter(
      (i) =>
        i.actionType === "Planned" ||
        i.actionType === "Maintenance" ||
        i.actionType === "Inspection" ||
        i.actionType === "Shutdown Preparation" ||
        i.executionWindow === "This Week" ||
        i.executionWindow === "Shutdown"
    ),
    monitoring: items.filter((i) => i.actionType === "Monitoring"),
    optimization: items.filter((i) => i.actionType === "Optimization"),
  };
}
