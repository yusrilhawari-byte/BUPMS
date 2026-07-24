/**
 * Formula variable definitions for engineering calculations.
 * No formulas — metadata only.
 */

export type FormulaVariable = {
  name: string;
  symbol: string;
  unit: string;
  description: string;
};

export type FormulaReference = {
  id: string;
  name: string;
  description: string;
  variables: FormulaVariable[];
  standardId: string;
  domain: "boiler" | "water-treatment" | "combustion" | "energy" | "common";
  /** TODO: Link to domain/calculations.ts function when implemented */
  calculationFunction?: string;
};

export const FORMULA_REFERENCES: FormulaReference[] = [
  {
    id: "boiler-efficiency-direct",
    name: "Boiler Efficiency (Direct Method)",
    description:
      "Ratio of useful steam energy output to fuel energy input, expressed as a percentage.",
    domain: "boiler",
    standardId: "asme-ptc-4",
    calculationFunction: "calculateBoilerEfficiency",
    variables: [
      {
        name: "Fuel Input",
        symbol: "Q_fuel",
        unit: "kJ",
        description: "Total energy content of fuel consumed.",
      },
      {
        name: "Steam Output",
        symbol: "m_steam",
        unit: "kg/h",
        description: "Mass flow rate of steam produced.",
      },
      {
        name: "Feedwater Enthalpy",
        symbol: "h_fw",
        unit: "kJ/kg",
        description: "Specific enthalpy of feedwater entering the boiler.",
      },
      {
        name: "Steam Enthalpy",
        symbol: "h_steam",
        unit: "kJ/kg",
        description: "Specific enthalpy of steam leaving the boiler.",
      },
    ],
  },
  {
    id: "specific-gas-consumption",
    name: "Specific Gas Consumption",
    description: "Fuel consumption per unit of steam generated.",
    domain: "boiler",
    standardId: "asme-ptc-4",
    calculationFunction: "calculateSpecificGasConsumption",
    variables: [
      {
        name: "Fuel Consumption",
        symbol: "m_fuel",
        unit: "kg",
        description: "Total fuel mass consumed over the period.",
      },
      {
        name: "Steam Generated",
        symbol: "m_steam",
        unit: "t",
        description: "Total steam mass produced over the period.",
      },
    ],
  },
  {
    id: "cycles-of-concentration",
    name: "Cycles of Concentration",
    description:
      "Ratio of dissolved solids concentration in boiler water to makeup water.",
    domain: "water-treatment",
    standardId: "asme-ptc-4",
    calculationFunction: "calculateCyclesOfConcentration",
    variables: [
      {
        name: "Makeup Water Conductivity",
        symbol: "C_mu",
        unit: "µS/cm",
        description: "Electrical conductivity of makeup water.",
      },
      {
        name: "Boiler Water Conductivity",
        symbol: "C_bw",
        unit: "µS/cm",
        description: "Electrical conductivity of boiler water.",
      },
    ],
  },
  {
    id: "excess-air",
    name: "Excess Air",
    description:
      "Percentage of combustion air supplied above the stoichiometric requirement.",
    domain: "combustion",
    standardId: "asme-ptc-30",
    calculationFunction: "calculateExcessAir",
    variables: [
      {
        name: "Measured Oxygen",
        symbol: "O₂",
        unit: "%",
        description: "Dry oxygen concentration in flue gas.",
      },
      {
        name: "Fuel Type",
        symbol: "fuel",
        unit: "—",
        description: "Fuel classification for stoichiometric reference.",
      },
    ],
  },
  {
    id: "enpi",
    name: "Energy Performance Indicator (EnPI)",
    description:
      "Normalized energy performance ratio comparing current to baseline period.",
    domain: "energy",
    standardId: "iso-50006",
    calculationFunction: "calculateEnPI",
    variables: [
      {
        name: "Baseline Energy",
        symbol: "E_baseline",
        unit: "kWh",
        description: "Energy consumption during the baseline reference period.",
      },
      {
        name: "Current Energy",
        symbol: "E_current",
        unit: "kWh",
        description: "Energy consumption during the current reporting period.",
      },
      {
        name: "Baseline Production",
        symbol: "P_baseline",
        unit: "t",
        description: "Production output during the baseline period.",
      },
      {
        name: "Current Production",
        symbol: "P_current",
        unit: "t",
        description: "Production output during the current period.",
      },
    ],
  },
];

export function getFormulaReference(id: string): FormulaReference | undefined {
  return FORMULA_REFERENCES.find((formula) => formula.id === id);
}
