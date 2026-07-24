import {
  READINESS_THRESHOLD,
  VALIDATION_WEIGHTS,
} from "@/features/production-readiness/constants/readiness-config";
import { validateArchitecture } from "@/features/production-readiness/architecture/architecture.validator";
import { validateDependencies } from "@/features/production-readiness/dependency/dependency.validator";
import { validatePipeline } from "@/features/production-readiness/pipeline/pipeline.validator";
import { validateRegistries } from "@/features/production-readiness/registry/registry.validator";
import { validateConfiguration } from "@/features/production-readiness/configuration/configuration.validator";
import { checkRuntimeReadiness } from "@/features/production-readiness/runtime/runtime-readiness.checker";
import { buildDiagnostics } from "@/features/production-readiness/diagnostics/diagnostics.builder";
import { buildReleaseManifest } from "@/features/production-readiness/manifest/release-manifest.builder";
import { buildVersionInfo } from "@/features/production-readiness/version/version.builder";
import { buildDocumentationIndex } from "@/features/production-readiness/documentation/documentation-index.builder";
import {
  calculateOverallScore,
  determineReleaseCandidate,
} from "@/features/production-readiness/shared/validation.helper";
import type { ProductionReadinessSnapshot } from "@/features/production-readiness/types/readiness.types";

/** Builds complete production readiness snapshot. */
export function buildReadinessSnapshot(): ProductionReadinessSnapshot {
  const architectureValidation = validateArchitecture();
  const dependencyValidation = validateDependencies();
  const pipelineValidation = validatePipeline();
  const registryValidation = validateRegistries();
  const configurationValidation = validateConfiguration();
  const runtimeReadiness = checkRuntimeReadiness();

  const validations = {
    architecture: architectureValidation,
    dependency: dependencyValidation,
    pipeline: pipelineValidation,
    registry: registryValidation,
    configuration: configurationValidation,
    runtime: runtimeReadiness,
  };

  const overallReadinessScore = calculateOverallScore(
    {
      architecture: architectureValidation.score,
      dependency: dependencyValidation.score,
      pipeline: pipelineValidation.score,
      registry: registryValidation.score,
      configuration: configurationValidation.score,
      runtime: runtimeReadiness.score,
    },
    VALIDATION_WEIGHTS
  );

  const releaseCandidate = determineReleaseCandidate(
    overallReadinessScore,
    READINESS_THRESHOLD,
    Object.values(validations)
  );

  return {
    architectureValidation,
    dependencyValidation,
    pipelineValidation,
    registryValidation,
    configurationValidation,
    runtimeReadiness,
    diagnostics: buildDiagnostics(validations),
    releaseManifest: buildReleaseManifest(),
    version: buildVersionInfo(),
    documentation: buildDocumentationIndex(),
    overallReadinessScore,
    releaseCandidate,
  };
}

export const readinessBuilder = {
  build: buildReadinessSnapshot,
};
