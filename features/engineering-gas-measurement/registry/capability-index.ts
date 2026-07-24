/**
 * Engineering Capability Index — gas measurement domain.
 * Registers all gas-related engineering capabilities for discipline orchestration.
 */

export type GasCapabilityIndexEntry = {
  id: string;
  title: string;
  category: "fuel-consumption" | "gas-measurement" | "volume-conversion" | "kpi";
  engineModule: string;
  unit: string;
  description: string;
};

export const ENGINEERING_GAS_CAPABILITY_INDEX: GasCapabilityIndexEntry[] = [
  {
    id: "fuel-consumption",
    title: "Fuel Consumption",
    category: "fuel-consumption",
    engineModule: "engineering-gas-measurement",
    unit: "Sm3",
    description: "Interval gas usage from cumulative base totalizer readings.",
  },
  {
    id: "gas-measurement",
    title: "Gas Measurement",
    category: "gas-measurement",
    engineModule: "engineering-gas-measurement",
    unit: "Sm3",
    description: "End-to-end gas measurement pipeline with Dresser G650 / miniELCOR traceability.",
  },
  {
    id: "volume-conversion",
    title: "Volume Conversion",
    category: "volume-conversion",
    engineModule: "engineering-gas-measurement",
    unit: "Sm3",
    description: "Configurable actual m³ → Sm³ → Nm³ conversion using plant base conditions.",
  },
  {
    id: "gas-usage",
    title: "Gas Usage",
    category: "kpi",
    engineModule: "engineering-gas-measurement",
    unit: "Sm3",
    description: "Interval gas consumption (CurrentTotalizer − PreviousTotalizer).",
  },
  {
    id: "average-flow",
    title: "Average Flow",
    category: "kpi",
    engineModule: "engineering-gas-measurement",
    unit: "Sm3/h",
    description: "Average gas flow over the observation interval.",
  },
  {
    id: "fuel-energy",
    title: "Fuel Energy",
    category: "kpi",
    engineModule: "engineering-gas-measurement",
    unit: "MMBTU",
    description: "Fuel energy content from base volume and configured heating value.",
  },
  {
    id: "specific-fuel-consumption",
    title: "Specific Fuel Consumption",
    category: "kpi",
    engineModule: "engineering-gas-measurement",
    unit: "Sm3/t",
    description: "Gas usage per unit steam production.",
  },
];

export function getGasCapabilityEntry(id: string): GasCapabilityIndexEntry | undefined {
  return ENGINEERING_GAS_CAPABILITY_INDEX.find((entry) => entry.id === id);
}
