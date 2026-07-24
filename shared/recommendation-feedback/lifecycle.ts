/**
 * Recommendation feedback lifecycle state machine.
 * Deterministic transition rules — no AI.
 */

import type { RecommendationLifecycleStatus } from "./types";

/** Valid forward transitions from each lifecycle status. */
export const LIFECYCLE_TRANSITIONS: Record<
  RecommendationLifecycleStatus,
  RecommendationLifecycleStatus[]
> = {
  generated: ["accepted", "rejected", "expired"],
  accepted: ["planned", "rejected", "expired"],
  planned: ["scheduled", "rejected", "expired"],
  scheduled: ["executing", "rejected", "expired"],
  executing: ["completed", "rejected"],
  completed: ["verified", "rejected"],
  verified: [],
  rejected: [],
  expired: [],
};

export function canTransition(
  from: RecommendationLifecycleStatus,
  to: RecommendationLifecycleStatus
): boolean {
  return LIFECYCLE_TRANSITIONS[from].includes(to);
}

export function getAllowedTransitions(
  status: RecommendationLifecycleStatus
): RecommendationLifecycleStatus[] {
  return [...LIFECYCLE_TRANSITIONS[status]];
}

export function assertTransition(
  from: RecommendationLifecycleStatus,
  to: RecommendationLifecycleStatus
): void {
  if (!canTransition(from, to)) {
    throw new Error(
      `Invalid feedback lifecycle transition: ${from} → ${to}`
    );
  }
}

export function isExecutionPhase(
  status: RecommendationLifecycleStatus
): boolean {
  return status === "executing" || status === "completed" || status === "verified";
}

export function requiresExecutionDate(
  status: RecommendationLifecycleStatus
): boolean {
  return ["scheduled", "executing", "completed", "verified"].includes(status);
}

export function requiresCompletedBy(
  status: RecommendationLifecycleStatus
): boolean {
  return ["completed", "verified"].includes(status);
}
