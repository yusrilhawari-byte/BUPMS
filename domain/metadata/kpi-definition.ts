/**
 * KPI definitions linking display metadata to formulas, units, and thresholds.
 * No calculations — metadata only.
 */

export type KpiDirection = "higher-is-better" | "lower-is-better";

export type KpiDefinition = {
  id: string;
  name: string;
  description: string;
  unit: string;
  category: string;
  direction: KpiDirection;
  formulaId?: string;
  thresholdId: string;
  domain: "boiler" | "water-treatment" | "combustion" | "energy" | "utility";
};

export const KPI_DEFINITIONS: KpiDefinition[] = [
  {
    id: "boiler-efficiency",
    name: "Boiler Efficiency",
    description: "Thermal efficiency of steam generation.",
    unit: "%",
    category: "boiler",
    direction: "higher-is-better",
    formulaId: "boiler-efficiency-direct",
    thresholdId: "boiler-efficiency",
    domain: "boiler",
  },
  {
    id: "steam-production",
    name: "Steam Production",
    description: "Total steam mass flow rate.",
    unit: "t/h",
    category: "steam",
    direction: "higher-is-better",
    thresholdId: "steam-pressure",
    domain: "boiler",
  },
  {
    id: "specific-gas-consumption",
    name: "Specific Gas Consumption",
    description: "Fuel consumption per tonne of steam.",
    unit: "kg/t",
    category: "gas",
    direction: "lower-is-better",
    formulaId: "specific-gas-consumption",
    thresholdId: "specific-gas",
    domain: "boiler",
  },
  {
    id: "condensate-return",
    name: "Condensate Return",
    description: "Percentage of condensate recovered to the system.",
    unit: "%",
    category: "water",
    direction: "higher-is-better",
    thresholdId: "condensate-return",
    domain: "water-treatment",
  },
  {
    id: "feedwater-temperature",
    name: "Feedwater Temperature",
    description: "Temperature of water entering the boiler.",
    unit: "°C",
    category: "temperature",
    direction: "higher-is-better",
    thresholdId: "feedwater-temperature",
    domain: "water-treatment",
  },
  {
    id: "blowdown-rate",
    name: "Blowdown Rate",
    description: "Rate of boiler blowdown discharge.",
    unit: "m³/h",
    category: "water",
    direction: "lower-is-better",
    formulaId: "cycles-of-concentration",
    thresholdId: "blowdown",
    domain: "water-treatment",
  },
  {
    id: "softener-conductivity",
    name: "Softener Conductivity",
    description: "Outlet water conductivity after softening.",
    unit: "µS/cm",
    category: "water",
    direction: "lower-is-better",
    thresholdId: "softener-conductivity",
    domain: "water-treatment",
  },
  {
    id: "chemical-tank-level",
    name: "Chemical Tank Level",
    description: "Remaining volume in chemical dosing tank.",
    unit: "%",
    category: "chemical",
    direction: "higher-is-better",
    thresholdId: "chemical-tank-level",
    domain: "water-treatment",
  },
];

export function getKpiDefinition(id: string): KpiDefinition | undefined {
  return KPI_DEFINITIONS.find((kpi) => kpi.id === id);
}
