/**
 * Executive Decision Card Engine — public API.
 * Single executive view per boiler.
 */

export type {
  ExecutiveStatus,
  ExecutiveHighlight,
  ExecutiveBusinessImpact,
  OperationalReadiness,
  ExecutiveAiMetadata,
  ExecutiveHistorianMetadata,
  ExecutiveDigitalTwinMetadata,
  ExecutivePlannerMetadata,
  NormalizedExecutiveContext,
  ExecutiveDecisionCard,
  TimelineResult,
  ForecastResult,
  ExecutiveDecisionCardInput,
  ExecutiveStatusRule,
  HeadlineTemplate,
  SummarySectionTemplate,
} from "./types";

export {
  EXECUTIVE_DECISION_CARD_CAPABILITIES,
  EXECUTIVE_DECISION_CARD_MODULE_METADATA,
} from "./metadata";
export type { ExecutiveCardCapabilityMetadata } from "./metadata";

export {
  EXECUTIVE_STATUS_REGISTRY,
  HEADLINE_TEMPLATE_REGISTRY,
  SUMMARY_SECTION_REGISTRY,
  CONFIDENCE_WEIGHTS,
  MAX_SUMMARY_WORDS,
  KEY_SIGNAL_LIMIT,
  TOP_RECOMMENDATION_LIMIT,
  TOP_OPPORTUNITY_LIMIT,
  TOP_EVIDENCE_LIMIT,
  resolveExecutiveStatus,
  selectHeadlineTemplate,
  getSummarySections,
} from "./registry";

export {
  deriveExecutiveStatus,
  buildOperationalReadiness,
  mapHealthStatusLabel,
  mapTrendLabel,
} from "./executive-status";

export { buildExecutiveHeadline } from "./headline";
export { buildExecutiveSummaryNarrative } from "./summary";
export { collectHighlights } from "./highlights";
export type { CollectedHighlights } from "./highlights";

export {
  consumeRecommendedOwner,
  consumeActionWindow,
  consumeRecommendedTodayAction,
} from "./owner";

export {
  normalizeExecutiveInput,
  mapToMissionControl,
  mapToBoilerWorkspace,
  mapToFleetRanking,
} from "./mapping";

export {
  runExecutiveDecisionCard,
  EXECUTIVE_DECISION_CARD_MODULE_METADATA as EXECUTIVE_CARD_METADATA,
} from "./executive-card";

export {
  runExecutiveDecisionCardQuery,
  getExecutiveCard,
  getExecutiveHeadline,
  getExecutiveSummary,
  getHighlights,
} from "./query";
