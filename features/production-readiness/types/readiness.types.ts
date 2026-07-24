import type { Timestamp } from "@/lib/core/types/common";

/** Validation status. */
export type ValidationStatus = "PASS" | "WARN" | "FAIL";

/** Individual validation finding. */
export type ValidationFinding = {
  id: string;
  category: string;
  status: ValidationStatus;
  message: string;
  detail?: string;
};

/** Validation result block. */
export type ValidationResult = {
  status: ValidationStatus;
  score: number;
  findings: ValidationFinding[];
  passed: number;
  failed: number;
  warnings: number;
  total: number;
};

/** Pipeline stage definition. */
export type PipelineStage = {
  id: string;
  name: string;
  layer: "ENGINE" | "CAPABILITY" | "ORCHESTRATOR";
  featureModule: string;
  serviceExport: string;
  upstreamStageId: string | null;
};

/** Pipeline stage validation entry. */
export type PipelineStageValidation = {
  stage: PipelineStage;
  status: ValidationStatus;
  registered: boolean;
  message: string;
};

/** Registry catalog entry validation. */
export type RegistryValidationEntry = {
  registryName: string;
  registryCode: string;
  templateCount: number;
  expectedMinCount: number;
  duplicateIds: string[];
  duplicateCodes: string[];
  status: ValidationStatus;
};

/** Runtime service registration entry. */
export type RuntimeServiceEntry = {
  serviceName: string;
  module: string;
  registered: boolean;
  category: "ENGINE" | "CAPABILITY" | "ORCHESTRATOR" | "PLATFORM";
};

/** Platform diagnostic entry. */
export type DiagnosticEntry = {
  id: string;
  severity: "INFO" | "WARNING" | "ERROR";
  category: string;
  message: string;
};

/** Release manifest. */
export type ReleaseManifest = {
  releaseId: string;
  buildTimestamp: Timestamp;
  architectureVersion: string;
  schemaVersion: string;
  capabilityCatalog: string[];
  engineCatalog: string[];
  platformComponents: string[];
};

/** Version information. */
export type VersionInfo = {
  semanticVersion: string;
  buildNumber: string;
  releaseCandidate: string;
  compatibility: string[];
  migrationNotes: string[];
};

/** Documentation index entry. */
export type DocumentationEntry = {
  id: string;
  title: string;
  category: "ARCHITECTURE" | "ENGINE" | "CAPABILITY" | "API" | "REGISTRY";
  module: string;
  description: string;
};

/** Documentation index. */
export type DocumentationIndex = {
  architecture: DocumentationEntry[];
  engines: DocumentationEntry[];
  capabilities: DocumentationEntry[];
  publicApis: DocumentationEntry[];
  registries: DocumentationEntry[];
};

/** Release candidate status. */
export type ReleaseCandidateStatus = "READY" | "NOT_READY" | "CONDITIONAL";

/** Production readiness snapshot. */
export type ProductionReadinessSnapshot = {
  architectureValidation: ValidationResult;
  dependencyValidation: ValidationResult;
  pipelineValidation: ValidationResult;
  registryValidation: ValidationResult;
  configurationValidation: ValidationResult;
  runtimeReadiness: ValidationResult;
  diagnostics: DiagnosticEntry[];
  releaseManifest: ReleaseManifest;
  version: VersionInfo;
  documentation: DocumentationIndex;
  overallReadinessScore: number;
  releaseCandidate: ReleaseCandidateStatus;
};

/** Production readiness report output. */
export type ProductionReadinessReport = {
  architectureValidation: ValidationResult;
  dependencyValidation: ValidationResult;
  pipelineValidation: ValidationResult;
  registryValidation: ValidationResult;
  configurationValidation: ValidationResult;
  runtimeReadiness: ValidationResult;
  diagnostics: DiagnosticEntry[];
  releaseManifest: ReleaseManifest;
  version: VersionInfo;
  documentation: DocumentationIndex;
  overallReadinessScore: number;
  releaseCandidate: ReleaseCandidateStatus;
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};
