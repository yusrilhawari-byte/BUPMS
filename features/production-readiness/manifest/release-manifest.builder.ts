import {
  ARCHITECTURE_VERSION,
  RELEASE_CANDIDATE_ID,
  SCHEMA_VERSION,
} from "@/features/production-readiness/constants/readiness-config";
import { PIPELINE_CATALOG } from "@/features/production-readiness/constants/pipeline-catalog";
import type { ReleaseManifest } from "@/features/production-readiness/types/readiness.types";

/** Builds release manifest for v1.0 RC. */
export function buildReleaseManifest(): ReleaseManifest {
  const engines = PIPELINE_CATALOG
    .filter((s) => s.layer === "ENGINE")
    .map((s) => s.featureModule);

  const capabilities = PIPELINE_CATALOG
    .filter((s) => s.layer === "CAPABILITY" || s.layer === "ORCHESTRATOR")
    .map((s) => s.featureModule);

  return {
    releaseId: RELEASE_CANDIDATE_ID,
    buildTimestamp: new Date().toISOString(),
    architectureVersion: ARCHITECTURE_VERSION,
    schemaVersion: SCHEMA_VERSION,
    capabilityCatalog: [...capabilities, "production-readiness"],
    engineCatalog: engines,
    platformComponents: [
      "platform-runtime",
      "platform-integration",
      "mission-control",
      "production-readiness",
    ],
  };
}

export const releaseManifestBuilder = {
  build: buildReleaseManifest,
};
