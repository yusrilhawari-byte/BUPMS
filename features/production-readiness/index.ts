// Types
export type {
  ValidationStatus,
  ValidationFinding,
  ValidationResult,
  PipelineStage,
  PipelineStageValidation,
  RegistryValidationEntry,
  RuntimeServiceEntry,
  DiagnosticEntry,
  ReleaseManifest,
  VersionInfo,
  DocumentationEntry,
  DocumentationIndex,
  ReleaseCandidateStatus,
  ProductionReadinessSnapshot,
  ProductionReadinessReport,
} from "@/features/production-readiness/types";

// Constants
export {
  ARCHITECTURE_VERSION,
  SCHEMA_VERSION,
  SEMANTIC_VERSION,
  BUILD_NUMBER,
  RELEASE_CANDIDATE_ID,
  READINESS_THRESHOLD,
  MAX_READINESS_SUMMARY_LINES,
  VALIDATION_WEIGHTS,
  FEATURE_FLAGS,
  CONFIGURATION_THRESHOLDS,
  PIPELINE_CATALOG,
  ARCHITECTURE_LAYERS,
  CAPABILITY_DEPENDENCY_RULES,
  ADR_COMPLIANCE_RULES,
} from "@/features/production-readiness/constants";

// Shared
export {
  createFinding,
  buildValidationResult,
  findDuplicates,
  calculateOverallScore,
  determineReleaseCandidate,
  REGISTRY_CATALOG,
  RUNTIME_SERVICE_CATALOG,
  type RegistrySeedCatalogEntry,
} from "@/features/production-readiness/shared";

// Architecture
export {
  validateArchitecture,
  architectureValidator,
} from "@/features/production-readiness/architecture/architecture.validator";

// Dependency
export {
  validateDependencies,
  dependencyValidator,
} from "@/features/production-readiness/dependency/dependency.validator";

// Pipeline
export {
  validatePipeline,
  pipelineValidator,
} from "@/features/production-readiness/pipeline/pipeline.validator";

// Registry
export {
  validateRegistries,
  registryValidator,
} from "@/features/production-readiness/registry/registry.validator";

// Configuration
export {
  validateConfiguration,
  configurationValidator,
} from "@/features/production-readiness/configuration/configuration.validator";

// Runtime
export {
  checkRuntimeReadiness,
  runtimeReadinessChecker,
} from "@/features/production-readiness/runtime/runtime-readiness.checker";

// Diagnostics
export {
  buildDiagnostics,
  diagnosticsBuilder,
} from "@/features/production-readiness/diagnostics/diagnostics.builder";

// Manifest
export {
  buildReleaseManifest,
  releaseManifestBuilder,
} from "@/features/production-readiness/manifest/release-manifest.builder";

// Version
export {
  buildVersionInfo,
  versionBuilder,
} from "@/features/production-readiness/version/version.builder";

// Documentation
export {
  buildDocumentationIndex,
  documentationIndexBuilder,
} from "@/features/production-readiness/documentation/documentation-index.builder";

// Builders
export {
  buildReadinessSnapshot,
  readinessBuilder,
} from "@/features/production-readiness/builders/readiness.builder";

export {
  buildProductionReport,
  readinessReportBuilder,
} from "@/features/production-readiness/builders/readiness-report.builder";

// Services
export {
  ProductionReadinessService,
  productionReadinessService,
  buildProductionReadinessReport,
} from "@/features/production-readiness/services/production-readiness.service";
