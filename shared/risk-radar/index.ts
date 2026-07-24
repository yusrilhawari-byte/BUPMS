/**
 * Risk Radar Engine — public API.
 * Predictive operational risk from deterministic outputs.
 */

export type {
  RadarRiskLevel,
  RadarTimeWindow,
  RadarSeverity,
  RadarProbability,
  EmergingRisk,
  RiskTimelineEntry,
  RiskBusinessImpact,
  RiskAiMetadata,
  RiskHistorianMetadata,
  RiskPlannerMetadata,
  RiskDigitalTwinMetadata,
  NormalizedRiskContext,
  RiskRadarResult,
  TimelineResult,
  ForecastResult,
  RiskRadarInput,
  RiskPatternRule,
  SeverityMappingRule,
  ProbabilityRule,
  TimeWindowRule,
  OverallRiskLevelRule,
  OwnerRule,
  EmergingScoreWeights,
} from "./types";

export {
  RISK_RADAR_CAPABILITIES,
  RISK_RADAR_MODULE_METADATA,
} from "./metadata";
export type { RiskRadarCapabilityMetadata } from "./metadata";

export {
  EMERGING_SCORE_WEIGHTS,
  SEVERITY_SCORES,
  PROBABILITY_SCORES,
  SEVERITY_MAPPING_REGISTRY,
  PROBABILITY_RULE_REGISTRY,
  TIME_WINDOW_REGISTRY,
  OVERALL_RISK_LEVEL_REGISTRY,
  RISK_PATTERN_REGISTRY,
  OWNER_REGISTRY,
  MONITORING_TEMPLATE_REGISTRY,
  resolveProbability,
  resolveTimeWindow,
  resolveOverallRiskLevel,
  mapSourceSeverity,
  findRiskPattern,
  assignOwner,
  getMonitoringTemplate,
  escalateSeverity,
  escalateProbability,
  escalateRiskLevel,
  getScoreWeights,
} from "./registry";

export {
  determineSeverity,
  severityToLevel,
  maxSeverity,
} from "./severity";

export {
  determineProbability,
  calculateEmergingScore,
  maxProbability,
  rankEmergingRisks,
} from "./probability";

export {
  selectBusinessImpact,
  buildRiskBusinessImpact,
  collectBusinessImpactsFromInput,
} from "./impact";

export {
  determineTimeWindow,
  buildRiskTimeline,
  windowToNarrative,
} from "./time-window";

export {
  resolveRecommendedOwner,
  assignRiskOwner,
} from "./owner";

export {
  collectFromPriority,
  collectFromSituation,
  collectFromRootCause,
  collectFromCorrelation,
  collectFromSignals,
  collectFromTimelineForecast,
  collectFromHealth,
  collectFromExecutive,
  mergeDuplicateRisks,
  buildMonitoringItems,
  buildExecutiveNarrative,
} from "./risk";

export {
  normalizeRiskInput,
  mapToMissionControl,
  mapToBoilerWorkspace,
  mapToFleetRiskRanking,
} from "./mapping";

export {
  runRiskRadar,
  RISK_RADAR_MODULE_METADATA as RISK_RADAR_ENGINE_METADATA,
} from "./engine";

export {
  runRiskRadarQuery,
  getHighestRisk,
  getEmergingRisks,
  getMonitoringItems,
  getRiskTimeline,
} from "./query";
