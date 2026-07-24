/**
 * Consolidated engineering reference catalog.
 * Links standards, formulas, and capabilities for traceability.
 */

export type EngineeringReferenceType =
  | "standard"
  | "regulation"
  | "plant-benchmark"
  | "internal-procedure"
  | "vendor-document";

export type EngineeringReference = {
  id: string;
  type: EngineeringReferenceType;
  title: string;
  organization: string;
  revision: string;
  applicableCapabilityIds: string[];
  applicableFormulaIds: string[];
  description: string;
  url: string | null;
};

export const ENGINEERING_REFERENCES: EngineeringReference[] = [
  {
    id: "ref-asme-ptc-4",
    type: "standard",
    title: "ASME PTC 4 — Fired Steam Generators",
    organization: "ASME",
    revision: "PTC 4.1",
    applicableCapabilityIds: ["boiler-efficiency", "specific-gas"],
    applicableFormulaIds: ["boiler-efficiency-direct"],
    description: "Performance test code for boiler efficiency evaluation.",
    url: null,
  },
  {
    id: "ref-iso-50001",
    type: "standard",
    title: "ISO 50001 — Energy Management Systems",
    organization: "ISO",
    revision: "2018",
    applicableCapabilityIds: ["specific-gas", "boiler-efficiency"],
    applicableFormulaIds: ["specific-gas-consumption"],
    description: "Energy performance indicator framework for industrial plants.",
    url: null,
  },
  {
    id: "ref-plant-benchmark-sgc",
    type: "plant-benchmark",
    title: "Plant Internal SGC Benchmark",
    organization: "BUPMS Plant Engineering",
    revision: "2026-Q2",
    applicableCapabilityIds: ["specific-gas"],
    applicableFormulaIds: ["specific-gas-consumption"],
    description: "Site-specific specific gas consumption targets for natural gas boilers.",
    url: null,
  },
  {
    id: "ref-iso-6976",
    type: "standard",
    title: "ISO 6976 — Natural Gas Calorific Values",
    organization: "ISO",
    revision: "2016",
    applicableCapabilityIds: ["boiler-efficiency", "specific-gas"],
    applicableFormulaIds: ["boiler-efficiency-direct", "specific-gas-consumption"],
    description: "Calculation of calorific values, density, and Wobbe index of natural gas.",
    url: null,
  },
  {
    id: "ref-bupms-combustion-procedure",
    type: "internal-procedure",
    title: "BUPMS Combustion Tuning Procedure",
    organization: "BUPMS Operations",
    revision: "v2.1",
    applicableCapabilityIds: ["boiler-efficiency", "specific-gas", "combustion"],
    applicableFormulaIds: [],
    description: "Standard procedure for excess air adjustment and combustion verification.",
    url: null,
  },
];

export function getReferencesForCapability(
  capabilityId: string
): EngineeringReference[] {
  return ENGINEERING_REFERENCES.filter((ref) =>
    ref.applicableCapabilityIds.includes(capabilityId)
  );
}

export function getReferencesForFormula(
  formulaId: string
): EngineeringReference[] {
  return ENGINEERING_REFERENCES.filter((ref) =>
    ref.applicableFormulaIds.includes(formulaId)
  );
}

export function getEngineeringReference(
  id: string
): EngineeringReference | undefined {
  return ENGINEERING_REFERENCES.find((ref) => ref.id === id);
}
