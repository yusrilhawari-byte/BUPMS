export {
  HEALTH_DISCIPLINE_REGISTRY,
  getActiveHealthDisciplines,
  getHealthDisciplineWeight,
} from "./registry";
export type { HealthDisciplineRegistration } from "./registry";

export {
  runBoilerHealthIndex,
  mapBoilerHealthToDashboard,
  mapBoilerHealthToWorkspace,
  mapBoilerHealthToDrawerEvidence,
  BOILER_HEALTH_METADATA,
} from "./boiler-health";

export type { BoilerHealthResult } from "./boiler-health";

export {
  runBoilerHealthTimeline,
  mapTimelineToDashboard,
  mapTimelineToWorkspace,
  mapTimelineToEvidenceTrend,
  buildTimelineEvidenceExtension,
  enrichHealthDrawerEvidence,
  DEFAULT_FORECAST_ENGINE,
} from "./history";

export type {
  BoilerHealthTimelineResult,
  HealthHistoryEntry,
  ForecastEngine,
  TimelineEvidenceExtension,
} from "./history";
