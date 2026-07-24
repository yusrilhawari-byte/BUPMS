/**
 * Feedback platform capability metadata.
 * Flags only — no implementation.
 */

import type { FeedbackCapabilityMetadata } from "./types";

/** Full platform integration support. */
export const FULL_FEEDBACK_CAPABILITIES: FeedbackCapabilityMetadata = {
  historianReady: true,
  plannerReady: true,
  workOrderReady: true,
  cmmsReady: true,
  erpReady: true,
  aiLearningReady: true,
};

/** Standard engineering feedback support. */
export const STANDARD_FEEDBACK_CAPABILITIES: FeedbackCapabilityMetadata = {
  historianReady: true,
  plannerReady: true,
  workOrderReady: true,
  cmmsReady: true,
  erpReady: false,
  aiLearningReady: true,
};

/** Observation-only feedback — limited integrations. */
export const OBSERVATION_FEEDBACK_CAPABILITIES: FeedbackCapabilityMetadata = {
  historianReady: true,
  plannerReady: false,
  workOrderReady: false,
  cmmsReady: false,
  erpReady: false,
  aiLearningReady: false,
};
