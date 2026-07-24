/**
 * Fleet Intelligence Engine — public API.
 * Single source of truth for boiler fleet intelligence.
 */

export type {
  FleetStatus,
  BoilerOperatingStatus,
  ProductionSnapshot,
  BoilerFleetEntry,
  FleetInput,
  FleetHealthSummary,
  FleetCapacitySummary,
  FleetAvailabilitySummary,
  FleetEfficiencySummary,
  FleetRiskSummary,
  FleetOpportunitySummary,
  FleetPrioritySummary,
  FleetRankingEntry,
  FleetBoilerHighlight,
  FleetAiMetadata,
  FleetHistorianMetadata,
  FleetPlannerMetadata,
  FleetDigitalTwinMetadata,
  FleetIntelligenceResult,
  TimelineResult,
  ForecastResult,
  FleetRankingWeights,
  FleetStatusRule,
  OperatingStatusRule,
} from "./types";

export {
  FLEET_INTELLIGENCE_CAPABILITIES,
  FLEET_INTELLIGENCE_MODULE_METADATA,
} from "./metadata";
export type { FleetIntelligenceCapabilityMetadata } from "./metadata";

export {
  FLEET_RANKING_WEIGHTS,
  RISK_LEVEL_SCORES,
  SITUATION_AVAILABILITY_SCORES,
  OPPORTUNITY_STATUS_SCORES,
  BUSINESS_SEVERITY_SCORES,
  PRIORITY_LEVEL_SCORES,
  FLEET_STATUS_REGISTRY,
  OPERATING_STATUS_REGISTRY,
  CAPACITY_UTILIZATION_THRESHOLDS,
  DEFAULT_CAPACITY_UNIT,
  FLEET_HEADLINE_TEMPLATES,
  resolveFleetStatus,
  resolveOperatingStatus,
  getRankingWeights,
  parseCapacityValue,
} from "./registry";

export {
  normalizeFleetInput,
  normalizeBoilerEntry,
  countByOperatingStatus,
} from "./collector";
export type { NormalizedBoilerSnapshot } from "./collector";

export {
  aggregateFleetHealth,
  findLowestHealthBoiler,
  findHighestEfficiencyBoiler,
  findHighestFuelConsumer,
} from "./health";

export {
  aggregateFleetCapacity,
  getCapacityUtilization,
} from "./capacity";

export { aggregateFleetAvailability } from "./availability";
export { aggregateFleetEfficiency } from "./aggregation";
export {
  aggregateFleetRisk,
  findHighestRiskBoiler,
} from "./risk";
export {
  aggregateFleetOpportunity,
  findHighestOpportunityBoiler,
} from "./opportunity";

export {
  calculateCompositeScore,
  generateFleetRanking,
  findBestPerformingBoiler,
} from "./ranking";

export {
  mapToMissionControl,
  mapToBoilerWorkspace,
  mapToExecutive,
} from "./mapping";

export {
  runFleetIntelligence,
  FLEET_INTELLIGENCE_MODULE_METADATA as FLEET_ENGINE_METADATA,
} from "./fleet-engine";

export {
  runFleetIntelligenceQuery,
  getFleetHealth,
  getFleetRanking,
  getFleetRisk,
  getFleetOpportunities,
  getFleetCapacity,
  getBestBoiler,
  getWorstBoiler,
} from "./query";
