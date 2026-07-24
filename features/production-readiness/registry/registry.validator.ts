import { CONFIGURATION_THRESHOLDS } from "@/features/production-readiness/constants/readiness-config";
import {
  REGISTRY_CATALOG,
  findDuplicates,
  buildValidationResult,
  createFinding,
} from "@/features/production-readiness/shared";
import type {
  RegistryValidationEntry,
  ValidationResult,
} from "@/features/production-readiness/types/readiness.types";

/** Validates all registries for completeness and consistency. */
export function validateRegistries(): ValidationResult {
  const findings = [];
  const entries: RegistryValidationEntry[] = [];

  for (const catalog of REGISTRY_CATALOG) {
    const templates = catalog.getTemplates();
    const ids = templates.map((t) => t.id);
    const codes = templates.map((t) => t.code);
    const duplicateIds = findDuplicates(ids);
    const duplicateCodes = findDuplicates(codes);
    const registryCount = catalog.getRegistryCount();
    const templateCount = templates.length;

    let status: RegistryValidationEntry["status"] = "PASS";
    if (duplicateIds.length > CONFIGURATION_THRESHOLDS.maxDuplicateIds) status = "FAIL";
    else if (registryCount < catalog.minTemplateCount) status = "FAIL";
    else if (registryCount !== templateCount) status = "WARN";

    entries.push({
      registryName: catalog.registryName,
      registryCode: catalog.registryCode,
      templateCount: registryCount,
      expectedMinCount: catalog.minTemplateCount,
      duplicateIds,
      duplicateCodes,
      status,
    });

    if (status === "FAIL") {
      findings.push(
        createFinding(
          "registry",
          "FAIL",
          `${catalog.registryName}: validation failed`,
          duplicateIds.length > 0
            ? `Duplicate IDs: ${duplicateIds.join(", ")}`
            : `Count ${registryCount} < minimum ${catalog.minTemplateCount}`
        )
      );
    } else if (status === "WARN") {
      findings.push(
        createFinding(
          "registry",
          "WARN",
          `${catalog.registryName}: seed/registry count mismatch`,
          `Seed: ${templateCount}, Registry: ${registryCount}`
        )
      );
    } else {
      findings.push(
        createFinding(
          "registry",
          "PASS",
          `${catalog.registryName}: ${registryCount} templates, no duplicates`
        )
      );
    }
  }

  findings.push(
    createFinding(
      "registry-completeness",
      entries.every((e) => e.status !== "FAIL") ? "PASS" : "FAIL",
      `${entries.length} registries validated across engineering pipeline and capabilities`
    )
  );

  return buildValidationResult(findings);
}

export const registryValidator = {
  validate: validateRegistries,
};
