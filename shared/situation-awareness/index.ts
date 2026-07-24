/**
 * Situation Awareness Engine — public API.
 * Single operational situation view per boiler.
 */

export type {
  OverallSituation,
  AwarenessLevel,
  StabilityLevel,
  SituationRiskLevel,
  UrgencyLevel,
  SystemStatus,
  AttentionArea,
  SituationBusinessImpact,
  SituationAiMetadata,
  SituationHistorianMetadata,
  SituationPlannerMetadata,
  SituationDigitalTwinMetadata,
  NormalizedSituationContext,
  SituationAwarenessResult,
  TimelineResult,
  ForecastResult,
  SituationAwarenessInput,
  SituationRule,
  AwarenessLevelRule,
  StabilityRule,
  UrgencyRule,
} from "./types";

export {
  SITUATION_AWARENESS_CAPABILITIES,
  SITUATION_AWARENESS_MODULE_METADATA,
} from "./metadata";
export type { SituationAwarenessCapabilityMetadata } from "./metadata";

export {
  SITUATION_RULE_REGISTRY,
  AWARENESS_LEVEL_REGISTRY,
  STABILITY_RULE_REGISTRY,
  URGENCY_RULE_REGISTRY,
  RISK_LEVEL_MAP,
  HEALTH_STATUS_RISK,
  SYSTEM_SCORE_THRESHOLDS,
  KEY_SIGNAL_LIMIT,
  ATTENTION_AREA_LIMIT,
  MONITORING_LIMIT,
  resolveOverallSituation,
  resolveAwarenessLevel,
  resolveStability,
  resolveUrgency,
  escalateRiskLevel,
} from "./registry";

export { determineOverallSituation } from "./status";
export { determineAwarenessLevel } from "./awareness";
export { determineRiskLevel } from "./risk";
export { determineStability } from "./stability";
export {
  determineUrgency,
  buildTodayFocus,
  buildShiftFocus,
} from "./urgency";
export {
  classifySystems,
  buildAttentionAreas,
  buildRecommendedAttention,
  buildRecommendedMonitoring,
  collectKeySignals,
} from "./attention";

export {
  normalizeSituationInput,
  mapToMissionControl,
  mapToBoilerWorkspace,
  mapToFleetOverview,
} from "./mapping";

export {
  runSituationAwareness,
  SITUATION_AWARENESS_MODULE_METADATA as SITUATION_ENGINE_METADATA,
} from "./engine";

export {
  runSituationAwarenessQuery,
  getSituation,
  getAttentionAreas,
  getCurrentRisk,
  getShiftFocus,
} from "./query";
