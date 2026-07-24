/**
 * Engineering formula traceability metadata.
 * Every capability can optionally declare formula traceability.
 */

import type { FormulaTraceabilityRecord } from "@/shared/intelligence/traceability-types";

import type { TraceabilityChain } from "@/shared/intelligence/traceability-types";

export type FormulaTraceabilityEntry = FormulaTraceabilityRecord & {
  capabilityIds: string[];
  formulaId: string;
};

export const FORMULA_TRACEABILITY_CATALOG: FormulaTraceabilityEntry[] = [
  {
    formulaId: "boiler-efficiency-direct",
    capabilityIds: ["boiler-efficiency"],
    formulaName: "Boiler Efficiency (Direct Method)",
    standard: "ASME PTC 4",
    revision: "PTC 4.1",
    source: "American Society of Mechanical Engineers",
    referenceUrl: null,
    notes:
      "Direct method comparing steam energy output to fuel energy input. Requires accurate enthalpy and flow measurements.",
    variables: ["steamFlow", "fuelFlow", "steamEnthalpy", "feedwaterEnthalpy", "fuelHhv"],
    calculationLimitations: [
      "Steady-state assumption",
      "Saturated steam assumption unless corrected",
      "Excludes blowdown and radiation losses in simplified form",
    ],
  },
  {
    formulaId: "specific-gas-consumption",
    capabilityIds: ["specific-gas"],
    formulaName: "Specific Gas Consumption",
    standard: "ISO 50001 · Plant Internal Benchmark",
    revision: "2018",
    source: "ISO energy performance indicator methodology",
    referenceUrl: null,
    notes:
      "Volumetric gas consumption per unit of steam produced. Requires standard-condition gas metering.",
    variables: ["gasConsumption", "steamProduction", "gasDensity"],
    calculationLimitations: [
      "Gas density compensation required",
      "Load variation not normalized in base formula",
      "Single-boiler evaluation only",
    ],
  },
];

export function getFormulaTraceability(
  formulaId: string
): FormulaTraceabilityEntry | undefined {
  return FORMULA_TRACEABILITY_CATALOG.find((e) => e.formulaId === formulaId);
}

export function getTraceabilityForCapability(
  capabilityId: string
): FormulaTraceabilityEntry | undefined {
  return FORMULA_TRACEABILITY_CATALOG.find((e) =>
    e.capabilityIds.includes(capabilityId)
  );
}

export function toTraceabilityChain(
  capabilityId: string
): TraceabilityChain | null {
  const entry = getTraceabilityForCapability(capabilityId);
  if (!entry) return null;

  const { capabilityIds: _ids, ...formulaTraceability } = entry;

  return {
    capabilityId,
    formulaTraceability,
    assumptions: formulaTraceability.calculationLimitations ?? [],
    references: [
      {
        type: "standard",
        id: entry.formulaId,
        label: `${entry.standard} ${entry.revision}`,
      },
      { type: "internal", id: capabilityId, label: "BUPMS Engineering Capability" },
    ],
  };
}
