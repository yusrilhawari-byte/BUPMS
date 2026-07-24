import type { Timestamp } from "@/lib/core/types/common";

/** Plant template category. */
export type PlantTemplateCategory =
  | "BOILER"
  | "STEAM"
  | "WATER"
  | "FUEL"
  | "AUXILIARY"
  | "UTILITY"
  | "HEALTH";

/** Component operational status. */
export type PlantComponentStatus =
  | "NORMAL"
  | "WARNING"
  | "CRITICAL"
  | "OFFLINE"
  | "STANDBY";

/** Intelligence snapshot attached to each plant object. */
export type PlantObjectIntelligence = {
  recommendation: string | null;
  prediction: string | null;
  decision: string | null;
  optimization: string | null;
};

/** Base plant component state. */
export type PlantComponentState = {
  id: string;
  code: string;
  name: string;
  status: PlantComponentStatus;
  health: number;
  confidence: number;
  intelligence: PlantObjectIntelligence;
  metadata?: Record<string, unknown>;
};

/** Boiler state. */
export type BoilerState = PlantComponentState & {
  boilerNumber: number;
  loadPercent: number | null;
};

/** Steam system aggregate. */
export type SteamSystemState = {
  header: PlantComponentState;
  distribution: PlantComponentState;
  demand: PlantComponentState;
};

/** Water treatment aggregate. */
export type WaterTreatmentState = {
  softener: PlantComponentState;
  deaerator: PlantComponentState;
  feedwater: PlantComponentState;
  condensate: PlantComponentState;
};

/** Fuel system aggregate. */
export type FuelSystemState = {
  gasSystem: PlantComponentState;
  fuelConsumption: PlantComponentState;
  combustion: PlantComponentState;
};

/** Auxiliary equipment aggregate. */
export type AuxiliaryState = {
  feedwaterPump: PlantComponentState;
  valves: PlantComponentState[];
  blowers: PlantComponentState[];
  fans: PlantComponentState[];
  economizer: PlantComponentState;
};

/** Utility aggregate. */
export type UtilityState = {
  components: PlantComponentState[];
  aggregateHealth: number;
  aggregateConfidence: number;
};

/** Plant root object. */
export type PlantState = {
  id: string;
  code: string;
  name: string;
  status: PlantComponentStatus;
  health: number;
  confidence: number;
  componentCount: number;
  intelligence: PlantObjectIntelligence;
};

/** Plant health summary. */
export type PlantHealthSummary = {
  overallHealth: number;
  engineeringHealth: number;
  operationalReadiness: number;
  optimizationScore: number;
  confidenceScore: number;
  riskLevel: PlantComponentStatus;
};

/** Canonical engineering plant state. */
export type EngineeringPlantState = {
  plant: PlantState;
  boilers: BoilerState[];
  steam: SteamSystemState;
  waterTreatment: WaterTreatmentState;
  fuelSystem: FuelSystemState;
  auxiliaries: AuxiliaryState;
  utilities: UtilityState;
  health: PlantHealthSummary;
};

/** Engineering plant state report output. */
export type EngineeringPlantStateReport = {
  plant: PlantState;
  boilers: BoilerState[];
  steam: SteamSystemState;
  waterTreatment: WaterTreatmentState;
  fuelSystem: FuelSystemState;
  auxiliaries: AuxiliaryState;
  utilities: UtilityState;
  overallHealth: number;
  engineeringHealth: number;
  operationalReadiness: number;
  optimization: number;
  confidence: number;
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Plant template in registry. */
export type PlantTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: PlantTemplateCategory;
  engineeringCategory: string;
  componentType: string;
  defaultHealth: number;
  defaultConfidence: number;
  tags: string[];
};
