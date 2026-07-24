import { ok, type Result } from "@/lib/core/application/result";
import { validateArchitecture } from "@/features/production-readiness/architecture/architecture.validator";
import { validatePipeline } from "@/features/production-readiness/pipeline/pipeline.validator";
import { checkRuntimeReadiness } from "@/features/production-readiness/runtime/runtime-readiness.checker";
import { buildReleaseManifest } from "@/features/production-readiness/manifest/release-manifest.builder";
import { buildVersionInfo } from "@/features/production-readiness/version/version.builder";
import { buildReadinessSnapshot } from "@/features/production-readiness/builders/readiness.builder";
import { buildProductionReport } from "@/features/production-readiness/builders/readiness-report.builder";
import type {
  ProductionReadinessReport,
  ProductionReadinessSnapshot,
  ReleaseManifest,
  ValidationResult,
  VersionInfo,
} from "@/features/production-readiness/types/readiness.types";

/**
 * Stateless production readiness service — validates BUPMS for v1.0 RC release.
 */
export class ProductionReadinessService {
  validateArchitecture(): ValidationResult {
    return validateArchitecture();
  }

  validatePipeline(): ValidationResult {
    return validatePipeline();
  }

  validateRuntime(): ValidationResult {
    return checkRuntimeReadiness();
  }

  generateManifest(): ReleaseManifest {
    return buildReleaseManifest();
  }

  generateVersion(): VersionInfo {
    return buildVersionInfo();
  }

  buildProductionReport(): Result<ProductionReadinessReport> {
    const report = buildProductionReport();
    return ok(report, "Production readiness report built.");
  }

  buildReadinessSnapshot(): ProductionReadinessSnapshot {
    return buildReadinessSnapshot();
  }

  summarize(): string[] {
    const report = buildProductionReport();
    return report.summary;
  }
}

export const productionReadinessService = new ProductionReadinessService();

/** Convenience: build production readiness report. */
export function buildProductionReadinessReport(): Result<ProductionReadinessReport> {
  return productionReadinessService.buildProductionReport();
}
