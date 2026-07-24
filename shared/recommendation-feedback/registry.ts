/**
 * In-memory recommendation feedback registry.
 * No database — foundation store for downstream persistence layers.
 */

import { createFeedbackRecord, updateFeedbackRecord } from "./feedback";
import type {
  CreateFeedbackInput,
  FeedbackFilter,
  RecommendationFeedback,
  UpdateFeedbackInput,
} from "./types";

const FEEDBACK_STORE: RecommendationFeedback[] = [];

export function getAllFeedback(): RecommendationFeedback[] {
  return FEEDBACK_STORE.map((record) => ({ ...record, metadata: { ...record.metadata } }));
}

export function getFeedbackById(id: string): RecommendationFeedback | undefined {
  const record = FEEDBACK_STORE.find((entry) => entry.id === id);
  return record ? { ...record, metadata: { ...record.metadata } } : undefined;
}

export function getFeedbackByRecommendationId(
  recommendationId: string
): RecommendationFeedback[] {
  return FEEDBACK_STORE.filter(
    (entry) => entry.recommendationId === recommendationId
  ).map((record) => ({ ...record, metadata: { ...record.metadata } }));
}

export function filterFeedback(filter: FeedbackFilter): RecommendationFeedback[] {
  return FEEDBACK_STORE.filter((entry) => {
    if (filter.equipmentId && entry.equipmentId !== filter.equipmentId) return false;
    if (filter.discipline && entry.discipline !== filter.discipline) return false;
    if (filter.recommendationId && entry.recommendationId !== filter.recommendationId) {
      return false;
    }
    if (filter.effectiveness && entry.effectiveness !== filter.effectiveness) {
      return false;
    }
    if (filter.status) {
      const statuses = Array.isArray(filter.status) ? filter.status : [filter.status];
      if (!statuses.includes(entry.status)) return false;
    }
    return true;
  }).map((record) => ({ ...record, metadata: { ...record.metadata } }));
}

export function registerFeedback(input: CreateFeedbackInput): RecommendationFeedback {
  const record = createFeedbackRecord(input);
  FEEDBACK_STORE.push(record);
  return { ...record, metadata: { ...record.metadata } };
}

export function updateFeedback(
  id: string,
  input: UpdateFeedbackInput
): RecommendationFeedback | undefined {
  const index = FEEDBACK_STORE.findIndex((entry) => entry.id === id);
  if (index < 0) return undefined;
  const updated = updateFeedbackRecord(FEEDBACK_STORE[index], input);
  FEEDBACK_STORE[index] = updated;
  return { ...updated, metadata: { ...updated.metadata } };
}

export function clearFeedbackRegistry(): void {
  FEEDBACK_STORE.length = 0;
}

export function getFeedbackCount(): number {
  return FEEDBACK_STORE.length;
}
