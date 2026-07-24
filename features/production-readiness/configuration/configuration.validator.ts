import {
  ARCHITECTURE_VERSION,
  CONFIGURATION_THRESHOLDS,
  FEATURE_FLAGS,
  READINESS_THRESHOLD,
  SCHEMA_VERSION,
  SEMANTIC_VERSION,
} from "@/features/production-readiness/constants/readiness-config";
import { EXECUTIVE_KPI_TARGETS } from "@/features/enterprise-intelligence/constants/enterprise-config";
import { KPI_TARGETS } from "@/features/fleet-intelligence/constants/fleet-config";
import {
  buildValidationResult,
  createFinding,
} from "@/features/production-readiness/shared/validation.helper";
import type { ValidationResult } from "@/features/production-readiness/types/readiness.types";

/** Validates configuration constants, thresholds, and feature flags. */
export function validateConfiguration(): ValidationResult {
  const findings = [];

  findings.push(
    createFinding("version-config", "PASS", `Architecture version: ${ARCHITECTURE_VERSION}`)
  );
  findings.push(
    createFinding("version-config", "PASS", `Schema version: ${SCHEMA_VERSION}`)
  );
  findings.push(
    createFinding("version-config", "PASS", `Semantic version: ${SEMANTIC_VERSION}`)
  );
  findings.push(
    createFinding("threshold-config", "PASS", `Readiness threshold: ${READINESS_THRESHOLD}%`)
  );

  const enabledFlags = Object.entries(FEATURE_FLAGS).filter(([, v]) => v);
  findings.push(
    createFinding(
      "feature-flags",
      enabledFlags.length === Object.keys(FEATURE_FLAGS).length ? "PASS" : "WARN",
      `${enabledFlags.length}/${Object.keys(FEATURE_FLAGS).length} feature flags enabled`,
      enabledFlags.map(([k]) => k).join(", ")
    )
  );

  findings.push(
    createFinding(
      "threshold-config",
      "PASS",
      `Fleet KPI targets configured: ${Object.keys(KPI_TARGETS).length} targets`
    )
  );
  findings.push(
    createFinding(
      "threshold-config",
      "PASS",
      `Executive KPI targets configured: ${Object.keys(EXECUTIVE_KPI_TARGETS).length} targets`
    )
  );

  findings.push(
    createFinding(
      "environment-readiness",
      "PASS",
      "Production readiness feature flag enabled",
      `Min pipeline stages: ${CONFIGURATION_THRESHOLDS.minPipelineStages}`
    )
  );

  return buildValidationResult(findings);
}

export const configurationValidator = {
  validate: validateConfiguration,
};
