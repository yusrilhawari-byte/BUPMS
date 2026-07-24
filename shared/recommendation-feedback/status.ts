/**
 * Recommendation lifecycle status definitions and helpers.
 */

import type { RecommendationLifecycleStatus } from "./types";

export const LIFECYCLE_STATUSES: RecommendationLifecycleStatus[] = [
  "generated",
  "accepted",
  "planned",
  "scheduled",
  "executing",
  "completed",
  "verified",
  "rejected",
  "expired",
];

export const LIFECYCLE_STATUS_LABELS: Record<
  RecommendationLifecycleStatus,
  string
> = {
  generated: "Generated",
  accepted: "Accepted",
  planned: "Planned",
  scheduled: "Scheduled",
  executing: "Executing",
  completed: "Completed",
  verified: "Verified",
  rejected: "Rejected",
  expired: "Expired",
};

export const TERMINAL_STATUSES: RecommendationLifecycleStatus[] = [
  "verified",
  "rejected",
  "expired",
];

export const ACTIVE_STATUSES: RecommendationLifecycleStatus[] = [
  "accepted",
  "planned",
  "scheduled",
  "executing",
];

export const COMPLETED_STATUSES: RecommendationLifecycleStatus[] = [
  "completed",
  "verified",
];

export const PENDING_STATUSES: RecommendationLifecycleStatus[] = [
  "generated",
  "accepted",
  "planned",
  "scheduled",
  "executing",
];

export function isLifecycleStatus(
  value: string
): value is RecommendationLifecycleStatus {
  return (LIFECYCLE_STATUSES as readonly string[]).includes(value);
}

export function isTerminalStatus(status: RecommendationLifecycleStatus): boolean {
  return (TERMINAL_STATUSES as readonly string[]).includes(status);
}

export function isCompletedStatus(status: RecommendationLifecycleStatus): boolean {
  return (COMPLETED_STATUSES as readonly string[]).includes(status);
}

export function isPendingStatus(status: RecommendationLifecycleStatus): boolean {
  return (PENDING_STATUSES as readonly string[]).includes(status);
}

export function isRejectedStatus(status: RecommendationLifecycleStatus): boolean {
  return status === "rejected";
}

export function isDelayedStatus(
  status: RecommendationLifecycleStatus,
  executionDate: string | null,
  referenceDate: string
): boolean {
  if (!executionDate) return false;
  if (!["planned", "scheduled", "executing"].includes(status)) return false;
  return new Date(executionDate).getTime() < new Date(referenceDate).getTime();
}
