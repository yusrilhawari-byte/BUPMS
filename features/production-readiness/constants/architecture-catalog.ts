/** Architecture layer definition. */
export type ArchitectureLayer = {
  id: string;
  name: string;
  order: number;
  allowedUpstreamLayers: string[];
};

/** BUPMS architecture layer hierarchy (ADR compliant). */
export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "ENGINE",
    name: "Engineering Engine Layer",
    order: 1,
    allowedUpstreamLayers: ["ENGINE"],
  },
  {
    id: "CAPABILITY",
    name: "Platform Capability Layer",
    order: 2,
    allowedUpstreamLayers: ["ENGINE", "CAPABILITY"],
  },
  {
    id: "ORCHESTRATOR",
    name: "Enterprise Orchestrator Layer",
    order: 3,
    allowedUpstreamLayers: ["CAPABILITY", "ORCHESTRATOR"],
  },
  {
    id: "READINESS",
    name: "Production Readiness Layer",
    order: 4,
    allowedUpstreamLayers: ["ENGINE", "CAPABILITY", "ORCHESTRATOR", "READINESS"],
  },
];

/** Capability upstream dependency rules (one-way). */
export const CAPABILITY_DEPENDENCY_RULES: Array<{
  capability: string;
  allowedUpstream: string[];
  forbiddenUpstream: string[];
}> = [
  {
    capability: "engineering-plant-state",
    allowedUpstream: ["engineering-ai-optimization"],
    forbiddenUpstream: ["digital-twin", "fleet-intelligence", "enterprise-intelligence"],
  },
  {
    capability: "digital-twin",
    allowedUpstream: ["engineering-plant-state"],
    forbiddenUpstream: ["engineering-calculation", "engineering-performance", "fleet-intelligence"],
  },
  {
    capability: "fleet-intelligence",
    allowedUpstream: ["digital-twin"],
    forbiddenUpstream: ["engineering-plant-state", "enterprise-intelligence", "engineering-calculation"],
  },
  {
    capability: "enterprise-intelligence",
    allowedUpstream: ["fleet-intelligence"],
    forbiddenUpstream: ["digital-twin", "engineering-plant-state", "engineering-calculation"],
  },
];

/** ADR compliance checklist. */
export const ADR_COMPLIANCE_RULES = [
  "Pure TypeScript engines — no React in engine modules",
  "Stateless service pattern for all engines and capabilities",
  "Registry-driven template resolution — no hardcoded lookups",
  "Builder pattern for report assembly — business logic in engines",
  "One-way pipeline dependency — each stage consumes prior output only",
  "Canonical plant state as SSOT for capability layer",
  "Single upstream dependency per capability tier",
] as const;
