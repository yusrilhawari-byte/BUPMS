/** BUPMS architecture version. */
export const ARCHITECTURE_VERSION = "1.0.0";

/** Schema version for reports. */
export const SCHEMA_VERSION = "1.0.0";

/** Semantic version for RC. */
export const SEMANTIC_VERSION = "1.0.0-rc.1";

/** Build number. */
export const BUILD_NUMBER = "BUPMS-2026-RC1";

/** Release candidate identifier. */
export const RELEASE_CANDIDATE_ID = "v1.0.0-rc.1";

/** Readiness score threshold for RC approval. */
export const READINESS_THRESHOLD = 95;

/** Maximum summary lines. */
export const MAX_READINESS_SUMMARY_LINES = 12;

/** Validation score weights. */
export const VALIDATION_WEIGHTS = {
  architecture: 0.15,
  dependency: 0.15,
  pipeline: 0.25,
  registry: 0.15,
  configuration: 0.1,
  runtime: 0.2,
} as const;

/** Feature flags for environment readiness. */
export const FEATURE_FLAGS = {
  engineeringPipeline: true,
  plantStateLayer: true,
  digitalTwinCapability: true,
  fleetIntelligence: true,
  enterpriseIntelligence: true,
  missionControlIntegration: true,
  productionReadiness: true,
} as const;

/** Configuration threshold bounds. */
export const CONFIGURATION_THRESHOLDS = {
  minRegistryTemplates: 1,
  maxDuplicateIds: 0,
  minPipelineStages: 20,
} as const;
