/**
 * Cross discipline relationship strength and priority ordering.
 */

import type { CrossDisciplinePriority } from "./types";

export const RELATIONSHIP_STRENGTH_ORDER = {
  strong: 3,
  medium: 2,
  weak: 1,
} as const;

export const PRIORITY_ORDER: CrossDisciplinePriority[] = [
  "immediate",
  "high",
  "medium",
  "low",
  "observation",
];

export const PRIORITY_LABELS: Record<CrossDisciplinePriority, string> = {
  immediate: "Immediate",
  high: "High",
  medium: "Medium",
  low: "Low",
  observation: "Observation",
};

export function comparePriority(
  a: CrossDisciplinePriority,
  b: CrossDisciplinePriority
): number {
  return PRIORITY_ORDER.indexOf(a) - PRIORITY_ORDER.indexOf(b);
}

export function priorityFromRulePriority(rulePriority: number): CrossDisciplinePriority {
  if (rulePriority <= 1) return "immediate";
  if (rulePriority <= 3) return "high";
  if (rulePriority <= 5) return "medium";
  if (rulePriority <= 7) return "low";
  return "observation";
}

export function strengthFromRulePriority(
  rulePriority: number
): "strong" | "medium" | "weak" {
  if (rulePriority <= 3) return "strong";
  if (rulePriority <= 6) return "medium";
  return "weak";
}
