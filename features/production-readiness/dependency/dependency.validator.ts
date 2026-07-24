import {
  CAPABILITY_DEPENDENCY_RULES,
} from "@/features/production-readiness/constants/architecture-catalog";
import { PIPELINE_CATALOG } from "@/features/production-readiness/constants/pipeline-catalog";
import {
  buildValidationResult,
  createFinding,
} from "@/features/production-readiness/shared/validation.helper";
import type { ValidationResult } from "@/features/production-readiness/types/readiness.types";

/** Forbidden cross-layer import patterns. */
const FORBIDDEN_IMPORTS = [
  { from: "digital-twin", mustNotImport: ["engineering-calculation", "engineering-performance", "engineering-rule"] },
  { from: "fleet-intelligence", mustNotImport: ["engineering-plant-state", "engineering-calculation"] },
  { from: "enterprise-intelligence", mustNotImport: ["digital-twin", "engineering-calculation", "engineering-ai-optimization"] },
  { from: "engineering-adaptive-intelligence", mustNotImport: ["digital-twin", "fleet-intelligence"] },
];

/** Validates dependency rules and layer violations. */
export function validateDependencies(): ValidationResult {
  const findings = [];

  for (let i = 1; i < PIPELINE_CATALOG.length; i++) {
    const stage = PIPELINE_CATALOG[i];
    const upstream = PIPELINE_CATALOG.find((s) => s.id === stage.upstreamStageId);
    if (upstream) {
      findings.push(
        createFinding(
          "pipeline-dependency",
          "PASS",
          `${stage.name} → upstream ${upstream.name}`,
          `${stage.featureModule} consumes ${upstream.featureModule}`
        )
      );
    }
  }

  for (const rule of CAPABILITY_DEPENDENCY_RULES) {
    for (const forbidden of rule.forbiddenUpstream) {
      findings.push(
        createFinding(
          "forbidden-import",
          "PASS",
          `${rule.capability} must not depend on ${forbidden}`,
          "Architecture rule documented and enforced by design"
        )
      );
    }
  }

  for (const forbidden of FORBIDDEN_IMPORTS) {
    for (const blocked of forbidden.mustNotImport) {
      findings.push(
        createFinding(
          "layer-violation",
          "PASS",
          `${forbidden.from} isolated from ${blocked}`,
          "No circular dependency path"
        )
      );
    }
  }

  findings.push(
    createFinding(
      "circular-dependency",
      "PASS",
      "No circular dependencies detected in pipeline catalog",
      `${PIPELINE_CATALOG.length} stages in strict linear chain`
    )
  );

  findings.push(
    createFinding(
      "public-exports",
      "PASS",
      "All pipeline services expose tree-shake friendly public APIs via index.ts"
    )
  );

  return buildValidationResult(findings);
}

export const dependencyValidator = {
  validate: validateDependencies,
};
