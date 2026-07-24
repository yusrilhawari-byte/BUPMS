import {
  BUILD_NUMBER,
  RELEASE_CANDIDATE_ID,
  SEMANTIC_VERSION,
} from "@/features/production-readiness/constants/readiness-config";
import type { VersionInfo } from "@/features/production-readiness/types/readiness.types";

/** Builds version information for release candidate. */
export function buildVersionInfo(): VersionInfo {
  return {
    semanticVersion: SEMANTIC_VERSION,
    buildNumber: BUILD_NUMBER,
    releaseCandidate: RELEASE_CANDIDATE_ID,
    compatibility: [
      "Node.js 18+",
      "TypeScript 5.x",
      "Next.js 16.x",
      "BUPMS Architecture v1.0",
    ],
    migrationNotes: [
      "v1.0.0-rc.1 — Initial release candidate",
      "Complete engineering intelligence pipeline (21 stages)",
      "Platform capability layer: Plant State → Digital Twin → Fleet → Enterprise",
      "Production readiness validation program included",
      "No breaking changes from pre-RC architecture",
    ],
  };
}

export const versionBuilder = {
  build: buildVersionInfo,
};
