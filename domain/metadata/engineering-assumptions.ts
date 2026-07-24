/**
 * Engineering assumption metadata catalog.
 * Assumptions must never be declared inside UI components.
 */

import type {
  AssumptionSet,
  EngineeringAssumption,
} from "@/shared/intelligence/assumption-types";

export type EngineeringAssumptionReference = EngineeringAssumption & {
  capabilityIds: string[];
  formulaId?: string;
};

export const ENGINEERING_ASSUMPTIONS: EngineeringAssumptionReference[] = [
  {
    id: "assume-steam-saturated",
    category: "thermodynamic",
    statement: "Steam is assumed saturated at measured operating pressure.",
    validity: "approximate",
    impact: "medium",
    source: "ASME PTC 4 — typical boiler performance evaluation practice",
    notes: "Superheated steam requires enthalpy correction.",
    capabilityIds: ["boiler-efficiency", "specific-gas"],
    formulaId: "boiler-efficiency-direct",
  },
  {
    id: "assume-hhv-source",
    category: "material-property",
    statement: "Fuel HHV is sourced from fuel gas chromatograph or contract specification.",
    validity: "valid",
    impact: "high",
    source: "Plant fuel quality certificate / ISO 6976",
    capabilityIds: ["boiler-efficiency", "specific-gas"],
    formulaId: "boiler-efficiency-direct",
  },
  {
    id: "assume-water-incompressible",
    category: "thermodynamic",
    statement: "Feedwater is treated as incompressible liquid for enthalpy lookup.",
    validity: "valid",
    impact: "low",
    source: "IAPWS IF-97 simplified application range",
    capabilityIds: ["boiler-efficiency"],
    formulaId: "boiler-efficiency-direct",
  },
  {
    id: "assume-ambient-condition",
    category: "environmental",
    statement: "Ambient conditions assumed at 25°C, 1 atm unless DCS compensated.",
    validity: "approximate",
    impact: "medium",
    source: "Plant operating procedure — standard day conditions",
    capabilityIds: ["boiler-efficiency", "specific-gas", "stack-temperature"],
  },
  {
    id: "assume-gas-density-std",
    category: "measurement",
    statement: "Gas volumetric flow referenced to standard conditions (15°C, 1.01325 bar).",
    validity: "valid",
    impact: "high",
    source: "ISO 6976 / plant gas meter compensation",
    capabilityIds: ["specific-gas"],
    formulaId: "specific-gas-consumption",
  },
  {
    id: "assume-steady-state",
    category: "calculation-limitation",
    statement: "Calculations assume steady-state operation over the evaluation window.",
    validity: "limited",
    impact: "medium",
    source: "BUPMS engineering methodology — snapshot evaluation",
    notes: "Transient load changes may introduce calculation error.",
    capabilityIds: ["boiler-efficiency", "specific-gas"],
  },
];

export function getAssumptionsForCapability(
  capabilityId: string
): EngineeringAssumptionReference[] {
  return ENGINEERING_ASSUMPTIONS.filter((a) =>
    a.capabilityIds.includes(capabilityId)
  );
}

export function getAssumptionsForFormula(
  formulaId: string
): EngineeringAssumptionReference[] {
  return ENGINEERING_ASSUMPTIONS.filter((a) => a.formulaId === formulaId);
}

export function toAssumptionSet(capabilityId: string): AssumptionSet {
  const assumptions = getAssumptionsForCapability(capabilityId);
  return {
    capabilityId,
    assumptions: assumptions.map(({ capabilityIds: _ids, formulaId: _fid, ...rest }) => rest),
    summary: `${assumptions.length} declared engineering assumption(s) for ${capabilityId}.`,
  };
}
