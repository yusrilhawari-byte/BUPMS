import type { PerformanceSnapshot } from "@/features/engineering-performance/types/performance.types";
import type {
  ImpactLevel,
  RulePriority,
  RuleSeverity,
  UrgencyLevel,
} from "@/features/engineering-rule/types/rule.types";
import {
  HEALTH_URGENCY_BOUNDARIES,
  PRIORITY_MATRIX,
  SEVERITY_IMPACT_MAP,
} from "@/features/engineering-rule/constants/rule-config";

/** Maps rule severity to impact level. */
export function severityToImpact(severity: RuleSeverity): ImpactLevel {
  const value = SEVERITY_IMPACT_MAP[severity];
  return Math.min(4, Math.max(1, value)) as ImpactLevel;
}

/** Derives urgency from PerformanceSnapshot health score. */
export function snapshotToUrgency(snapshot: PerformanceSnapshot): UrgencyLevel {
  const score = snapshot.healthScore;

  if (score < HEALTH_URGENCY_BOUNDARIES.critical) return 4;
  if (score < HEALTH_URGENCY_BOUNDARIES.high) return 3;
  if (score < HEALTH_URGENCY_BOUNDARIES.medium) return 2;
  return 1;
}

/** Computes priority from Impact × Urgency matrix. */
export function computePriority(impact: ImpactLevel, urgency: UrgencyLevel): RulePriority {
  const key = `${impact}-${urgency}`;
  return PRIORITY_MATRIX[key] ?? "LOW";
}

/** Computes final priority for a triggered rule. */
export function computeRulePriority(
  severity: RuleSeverity,
  snapshot: PerformanceSnapshot
): RulePriority {
  const impact = severityToImpact(severity);
  const urgency = snapshotToUrgency(snapshot);
  return computePriority(impact, urgency);
}

export const priorityEngine = {
  name: "priority-engine",
  compute: computeRulePriority,
};
