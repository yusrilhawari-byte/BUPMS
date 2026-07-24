/**
 * In-memory feedback record builders and mutators.
 * No database — foundation store only.
 */

import { STANDARD_FEEDBACK_CAPABILITIES } from "./metadata";
import { assertTransition } from "./lifecycle";
import type {
  CreateFeedbackInput,
  RecommendationFeedback,
  RecommendationLifecycleStatus,
  UpdateFeedbackInput,
} from "./types";

let feedbackIdCounter = 0;

export function resetFeedbackIdCounter(): void {
  feedbackIdCounter = 0;
}

function nextFeedbackId(): string {
  feedbackIdCounter += 1;
  return `feedback-${String(feedbackIdCounter).padStart(6, "0")}`;
}

export function createFeedbackRecord(
  input: CreateFeedbackInput,
  now = new Date().toISOString()
): RecommendationFeedback {
  return {
    id: nextFeedbackId(),
    recommendationId: input.recommendationId,
    equipmentId: input.equipmentId,
    discipline: input.discipline,
    status: input.status ?? "generated",
    executionDate: input.executionDate ?? null,
    completedBy: input.completedBy ?? null,
    estimatedBenefit: input.estimatedBenefit ?? null,
    actualBenefit: input.actualBenefit ?? null,
    estimatedCost: input.estimatedCost ?? null,
    actualCost: input.actualCost ?? null,
    estimatedDuration: input.estimatedDuration ?? null,
    actualDuration: input.actualDuration ?? null,
    engineeringResult: input.engineeringResult ?? null,
    businessResult: input.businessResult ?? null,
    effectiveness: input.effectiveness ?? "unknown",
    notes: input.notes ?? null,
    metadata: {
      ...STANDARD_FEEDBACK_CAPABILITIES,
      ...input.metadata,
    },
    createdAt: now,
    updatedAt: now,
  };
}

export function updateFeedbackRecord(
  record: RecommendationFeedback,
  input: UpdateFeedbackInput,
  now = new Date().toISOString()
): RecommendationFeedback {
  if (input.status && input.status !== record.status) {
    assertTransition(record.status, input.status);
  }

  return {
    ...record,
    ...input,
    metadata: input.metadata
      ? { ...record.metadata, ...input.metadata }
      : record.metadata,
    updatedAt: now,
  };
}

export function transitionFeedbackStatus(
  record: RecommendationFeedback,
  status: RecommendationLifecycleStatus,
  now = new Date().toISOString()
): RecommendationFeedback {
  return updateFeedbackRecord(record, { status }, now);
}

export function cloneFeedbackRecord(
  record: RecommendationFeedback
): RecommendationFeedback {
  return { ...record, metadata: { ...record.metadata } };
}
