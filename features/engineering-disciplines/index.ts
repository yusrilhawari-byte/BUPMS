export { ENGINEERING_DISCIPLINE_REGISTRY, getDiscipline, getActiveDisciplines } from "./registry";
export type { EngineeringDisciplineId, EngineeringDisciplineEntry } from "./registry";

export {
  runCombustionIntelligence,
  mapCombustionToDrawerEvidence,
  mapCombustionToRecommendation,
  COMBUSTION_DISCIPLINE_METADATA,
  COMBUSTION_CAPABILITY_WEIGHTS,
} from "./combustion";

export type { CombustionIntelligenceResult } from "./combustion";

export {
  runFeedwaterIntelligence,
  mapFeedwaterToHealthDiscipline,
  mapFeedwaterToDashboardSummary,
  mapFeedwaterToRecommendation,
  mapFeedwaterToWorkspaceBreakdown,
  mapFeedwaterToWorkspace,
  mapFeedwaterToDrawerEvidence,
  FEEDWATER_DISCIPLINE_METADATA,
  FEEDWATER_CAPABILITY_WEIGHTS,
} from "./feedwater";

export type { FeedwaterIntelligenceResult } from "./feedwater";

export {
  runSteamIntelligence,
  mapSteamToHealthDiscipline,
  mapSteamToDashboardSummary,
  mapSteamToRecommendation,
  mapSteamToWorkspaceBreakdown,
  mapSteamToWorkspace,
  mapSteamToDrawerEvidence,
  STEAM_DISCIPLINE_METADATA,
  STEAM_CAPABILITY_WEIGHTS,
} from "./steam";

export type { SteamIntelligenceResult } from "./steam";

export {
  runWaterTreatmentIntelligence,
  mapWaterTreatmentToHealthDiscipline,
  mapWaterTreatmentToDashboardSummary,
  mapWaterTreatmentToRecommendation,
  mapWaterTreatmentToWorkspaceBreakdown,
  mapWaterTreatmentToWorkspace,
  mapWaterTreatmentToDrawerEvidence,
  WATER_TREATMENT_DISCIPLINE_METADATA,
  WATER_TREATMENT_CAPABILITY_WEIGHTS,
} from "./water-treatment";

export type { WaterTreatmentIntelligenceResult } from "./water-treatment";
