/**
 * Fleet Intelligence Engine — core type contracts.
 * Plant-level aggregation — no engineering calculations.
 */

import type { ActionCenterResult } from "../action-center";
import type { ExecutiveDecisionCard } from "../executive-decision-card";
import type { EngineeringOpportunityResult } from "../engineering-opportunity";
import type { OperationalPriorityResult } from "../operational-priority";
import type { RiskRadarResult } from "../risk-radar";
import type { SituationAwarenessResult } from "../situation-awareness";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type {
  BoilerHealthTimelineResult,
  HealthForecast,
} from "@/features/engineering-health/history/types";

export type FleetStatus =
  | "Healthy"
  | "Good"
  | "Attention Required"
  | "High Load"
  | "Capacity Limited"
  | "High Risk"
  | "Critical";

export type BoilerOperatingStatus =
  | "operating"
  | "standby"
  | "maintenance"
  | "offline";

export type ProductionSnapshot = {
  currentSteamProduction: number | null;
  productionCapacity: number | null;
  steamDemand: number | null;
  efficiencyScore: number | null;
  fuelConsumptionIndex: number | null;
  operationalStatus: BoilerOperatingStatus;
  unit: string;
};

export type BoilerFleetEntry = {
  equipmentId: string;
  boilerName: string;
  boilerHealth: BoilerHealthResult;
  timeline?: TimelineResult;
  forecast?: ForecastResult;
  operationalPriority: OperationalPriorityResult;
  engineeringOpportunity: EngineeringOpportunityResult;
  executiveDecisionCard: ExecutiveDecisionCard;
  situationAwareness: SituationAwarenessResult;
  riskRadar: RiskRadarResult;
  actionCenter: ActionCenterResult;
  productionSnapshot?: Partial<ProductionSnapshot>;
};

export type FleetInput = {
  plantId?: string;
  plantName?: string;
  snapshotId?: string;
  timestamp?: string;
  boilers: BoilerFleetEntry[];
  fleetSteamDemand?: number | null;
};

export type FleetHealthSummary = {
  averageScore: number;
  lowestScore: number;
  highestScore: number;
  status: FleetStatus;
  boilerCount: number;
  healthyCount: number;
  attentionCount: number;
  criticalCount: number;
};

export type FleetCapacitySummary = {
  fleetCapacity: number;
  availableCapacity: number;
  reserveCapacity: number;
  operatingCapacity: number;
  productionCapacity: number;
  currentSteamProduction: number;
  steamDemandCoverage: number | null;
  unit: string;
};

export type FleetAvailabilitySummary = {
  fleetAvailability: number;
  operatingBoilers: number;
  standbyBoilers: number;
  maintenanceBoilers: number;
  offlineBoilers: number;
};

export type FleetEfficiencySummary = {
  fleetEfficiency: number;
  highestEfficiencyBoiler: string | null;
  lowestEfficiencyBoiler: string | null;
};

export type FleetRiskSummary = {
  level: string;
  highestRiskBoiler: string | null;
  criticalBoilerCount: number;
  summary: string;
};

export type FleetOpportunitySummary = {
  level: string;
  highestOpportunityBoiler: string | null;
  totalOpportunities: number;
  summary: string;
};

export type FleetPrioritySummary = {
  topPriority: string | null;
  topBoiler: string | null;
  summary: string;
};

export type FleetRankingEntry = {
  rank: number;
  equipmentId: string;
  boilerName: string;
  compositeScore: number;
  healthScore: number;
  efficiencyScore: number;
  riskScore: number;
  availabilityScore: number;
  opportunityScore: number;
  productionScore: number;
  businessScore: number;
  priorityScore: number;
  fleetStatus: FleetStatus;
  headline: string;
};

export type FleetBoilerHighlight = {
  equipmentId: string;
  boilerName: string;
  label: string;
};

export type FleetAiMetadata = {
  assumptions: string[];
  aggregationTrace: string[];
  rankingTrace: string[];
  sourceModules: string[];
};

export type FleetHistorianMetadata = {
  timestamp: string;
  plantId: string | null;
  boilerCount: number;
  fleetStatus: FleetStatus;
  fleetHealthScore: number;
};

export type FleetPlannerMetadata = {
  plannerReady: boolean;
  productionReadiness: boolean;
  capacityLimited: boolean;
  actionCount: number;
};

export type FleetDigitalTwinMetadata = {
  plantContext: string | null;
  operatingBoilerIds: string[];
  totalCapacity: number;
  unit: string;
};

export type FleetIntelligenceResult = {
  plantId: string | null;
  plantName: string;
  fleetHealth: FleetHealthSummary;
  fleetAvailability: FleetAvailabilitySummary;
  fleetEfficiency: FleetEfficiencySummary;
  fleetCapacity: FleetCapacitySummary;
  availableCapacity: number;
  productionCapacity: number;
  currentSteamProduction: number;
  steamDemandCoverage: number | null;
  operatingBoilers: number;
  standbyBoilers: number;
  maintenanceBoilers: number;
  highestRiskBoiler: FleetBoilerHighlight | null;
  bestPerformingBoiler: FleetBoilerHighlight | null;
  lowestHealthBoiler: FleetBoilerHighlight | null;
  highestEfficiencyBoiler: FleetBoilerHighlight | null;
  highestFuelConsumer: FleetBoilerHighlight | null;
  highestOpportunityBoiler: FleetBoilerHighlight | null;
  fleetRisk: FleetRiskSummary;
  fleetOpportunity: FleetOpportunitySummary;
  fleetPriority: FleetPrioritySummary;
  fleetRecommendations: string[];
  fleetActionQueue: import("../action-center").ActionCenterItem[];
  fleetSignals: string[];
  fleetRanking: FleetRankingEntry[];
  fleetSummary: string;
  executiveHeadline: string;
  executiveSummary: string;
  confidence: number;
  generatedAt: string;
  historianMetadata: FleetHistorianMetadata;
  plannerMetadata: FleetPlannerMetadata;
  digitalTwinMetadata: FleetDigitalTwinMetadata;
  aiMetadata: FleetAiMetadata;
};

export type TimelineResult = BoilerHealthTimelineResult;
export type ForecastResult = HealthForecast;

export type FleetRankingWeights = {
  health: number;
  efficiency: number;
  risk: number;
  availability: number;
  opportunity: number;
  production: number;
  businessImpact: number;
  priority: number;
};

export type FleetStatusRule = {
  id: string;
  criticalBoilerCountMin: number;
  highRiskBoilerCountMin: number;
  attentionBoilerCountMin: number;
  capacityUtilizationMin: number;
  fleetStatus: FleetStatus;
  priority: number;
};

export type OperatingStatusRule = {
  id: string;
  situationTypes: string[];
  actionCenterStatuses: string[];
  operationalStatuses: string[];
  operatingStatus: BoilerOperatingStatus;
  priority: number;
};
