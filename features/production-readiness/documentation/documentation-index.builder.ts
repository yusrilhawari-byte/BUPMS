import { PIPELINE_CATALOG } from "@/features/production-readiness/constants/pipeline-catalog";
import { REGISTRY_CATALOG, RUNTIME_SERVICE_CATALOG } from "@/features/production-readiness/shared/registry-catalog";
import { ADR_COMPLIANCE_RULES, ARCHITECTURE_LAYERS } from "@/features/production-readiness/constants/architecture-catalog";
import type { DocumentationIndex } from "@/features/production-readiness/types/readiness.types";

/** Builds documentation index catalog. */
export function buildDocumentationIndex(): DocumentationIndex {
  const architecture = ARCHITECTURE_LAYERS.map((layer) => ({
    id: `arch-${layer.id.toLowerCase()}`,
    title: layer.name,
    category: "ARCHITECTURE" as const,
    module: "production-readiness/constants/architecture-catalog",
    description: `Layer order ${layer.order} — upstream: ${layer.allowedUpstreamLayers.join(", ")}`,
  }));

  architecture.push({
    id: "arch-adr",
    title: "ADR Compliance Rules",
    category: "ARCHITECTURE",
    module: "production-readiness",
    description: `${ADR_COMPLIANCE_RULES.length} architecture decision rules`,
  });

  const engines = PIPELINE_CATALOG
    .filter((s) => s.layer === "ENGINE")
    .map((s) => ({
      id: `eng-${s.id}`,
      title: s.name,
      category: "ENGINE" as const,
      module: `features/${s.featureModule}`,
      description: `Service: ${s.serviceExport}, upstream: ${s.upstreamStageId ?? "none"}`,
    }));

  const capabilities = PIPELINE_CATALOG
    .filter((s) => s.layer === "CAPABILITY" || s.layer === "ORCHESTRATOR")
    .map((s) => ({
      id: `cap-${s.id}`,
      title: s.name,
      category: "CAPABILITY" as const,
      module: `features/${s.featureModule}`,
      description: `Service: ${s.serviceExport}, layer: ${s.layer}`,
    }));

  const publicApis = RUNTIME_SERVICE_CATALOG.map((s) => ({
    id: `api-${s.serviceName}`,
    title: s.serviceName,
    category: "API" as const,
    module: `features/${s.module}`,
    description: `Public service export — ${s.category}`,
  }));

  const registries = REGISTRY_CATALOG.map((r) => ({
    id: `reg-${r.registryCode.toLowerCase()}`,
    title: r.registryName,
    category: "REGISTRY" as const,
    module: `features/${r.module}/registry`,
    description: `Code: ${r.registryCode}, min templates: ${r.minTemplateCount}`,
  }));

  return {
    architecture,
    engines,
    capabilities,
    publicApis,
    registries,
  };
}

export const documentationIndexBuilder = {
  build: buildDocumentationIndex,
};
