import { MAX_READINESS_SUMMARY_LINES } from "@/features/production-readiness/constants/readiness-config";
import { buildReadinessSnapshot } from "@/features/production-readiness/builders/readiness.builder";
import type {
  ProductionReadinessReport,
  ProductionReadinessSnapshot,
} from "@/features/production-readiness/types/readiness.types";

function buildSummary(snapshot: ProductionReadinessSnapshot): string[] {
  const summary: string[] = [];

  summary.push(
    `BUPMS v1.0 Release Candidate — overall readiness: ${snapshot.overallReadinessScore}%, status: ${snapshot.releaseCandidate}.`
  );

  summary.push(
    `Architecture: ${snapshot.architectureValidation.status} (${snapshot.architectureValidation.score}%), Pipeline: ${snapshot.pipelineValidation.status} (${snapshot.pipelineValidation.score}%).`
  );

  summary.push(
    `Registry: ${snapshot.registryValidation.status} (${snapshot.registryValidation.score}%), Runtime: ${snapshot.runtimeReadiness.status} (${snapshot.runtimeReadiness.score}%).`
  );

  summary.push(
    `Release: ${snapshot.releaseManifest.releaseId} — ${snapshot.releaseManifest.engineCatalog.length} engines, ${snapshot.releaseManifest.capabilityCatalog.length} capabilities.`
  );

  const errors = snapshot.diagnostics.filter((d) => d.severity === "ERROR");
  const warnings = snapshot.diagnostics.filter((d) => d.severity === "WARNING");

  if (errors.length > 0) {
    summary.push(`${errors.length} readiness error(s) require attention.`);
  }
  if (warnings.length > 0) {
    summary.push(`${warnings.length} readiness warning(s) noted.`);
  }

  if (snapshot.releaseCandidate === "READY") {
    summary.push("Release Candidate Status: READY — all validation gates passed.");
  } else if (snapshot.releaseCandidate === "CONDITIONAL") {
    summary.push("Release Candidate Status: CONDITIONAL — review warnings before release.");
  } else {
    summary.push("Release Candidate Status: NOT_READY — resolve failures before release.");
  }

  summary.push(
    `Documentation index: ${snapshot.documentation.engines.length} engines, ${snapshot.documentation.capabilities.length} capabilities, ${snapshot.documentation.registries.length} registries.`
  );

  return summary.slice(0, MAX_READINESS_SUMMARY_LINES);
}

/** Builds full ProductionReadinessReport. */
export function buildProductionReport(): ProductionReadinessReport {
  const snapshot = buildReadinessSnapshot();

  return {
    architectureValidation: snapshot.architectureValidation,
    dependencyValidation: snapshot.dependencyValidation,
    pipelineValidation: snapshot.pipelineValidation,
    registryValidation: snapshot.registryValidation,
    configurationValidation: snapshot.configurationValidation,
    runtimeReadiness: snapshot.runtimeReadiness,
    diagnostics: snapshot.diagnostics,
    releaseManifest: snapshot.releaseManifest,
    version: snapshot.version,
    documentation: snapshot.documentation,
    overallReadinessScore: snapshot.overallReadinessScore,
    releaseCandidate: snapshot.releaseCandidate,
    summary: buildSummary(snapshot),
    timestamp: new Date().toISOString(),
    metadata: {
      architectureStatus: snapshot.architectureValidation.status,
      pipelineStatus: snapshot.pipelineValidation.status,
      registryStatus: snapshot.registryValidation.status,
      runtimeStatus: snapshot.runtimeReadiness.status,
      totalDiagnostics: snapshot.diagnostics.length,
      errorCount: snapshot.diagnostics.filter((d) => d.severity === "ERROR").length,
      warningCount: snapshot.diagnostics.filter((d) => d.severity === "WARNING").length,
      engineCount: snapshot.releaseManifest.engineCatalog.length,
      capabilityCount: snapshot.releaseManifest.capabilityCatalog.length,
      semanticVersion: snapshot.version.semanticVersion,
      buildNumber: snapshot.version.buildNumber,
    },
  };
}

export const readinessReportBuilder = {
  build: buildProductionReport,
};
