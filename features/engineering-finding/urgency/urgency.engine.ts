import type {
  FindingPriority,
  FindingSeverity,
  UrgencyCategory,
} from "@/features/engineering-finding/types/finding.types";
import {
  PRIORITY_URGENCY_MAP,
  SEVERITY_URGENCY_OVERRIDE,
} from "@/features/engineering-finding/constants/finding-config";

/** Evaluates urgency category from severity and priority. */
export function evaluateUrgency(
  severity: FindingSeverity,
  priority: FindingPriority,
  ruleCount = 1
): UrgencyCategory {
  const severityOverride = SEVERITY_URGENCY_OVERRIDE[severity];
  if (severityOverride) {
    if (ruleCount >= 3 && severity === "critical") return "IMMEDIATE";
    return severityOverride;
  }

  const base = PRIORITY_URGENCY_MAP[priority];

  if (ruleCount >= 3 && priority === "HIGH") return "TODAY";
  if (ruleCount === 1 && priority === "LOW") return "MONITOR";

  return base;
}

/** Escalates urgency if multiple critical rules contribute. */
export function escalateUrgency(
  current: UrgencyCategory,
  contributingRuleCount: number,
  maxSeverity: FindingSeverity
): UrgencyCategory {
  if (maxSeverity === "critical" && contributingRuleCount >= 2) return "IMMEDIATE";
  if (maxSeverity === "high" && contributingRuleCount >= 3) return "TODAY";
  return current;
}

export const urgencyEngine = {
  name: "urgency-engine",
  evaluate: evaluateUrgency,
};
