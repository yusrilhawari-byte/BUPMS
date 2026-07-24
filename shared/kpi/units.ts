/**
 * Centralized KPI unit registry.
 * Metadata only — no unit conversion calculations.
 */

export type KPIUnitCategory =
  | "dimensionless"
  | "percentage"
  | "pressure"
  | "temperature"
  | "flow-mass"
  | "flow-volume"
  | "flow-steam"
  | "gas"
  | "energy"
  | "power"
  | "concentration"
  | "chemical"
  | "mass"
  | "currency"
  | "score"
  | "time";

export type KPIUnitSymbol =
  | "%"
  | "index"
  | "score"
  | "TPH"
  | "t/h"
  | "kg/h"
  | "Nm³"
  | "Nm³/h"
  | "Nm³/ton"
  | "kg/t"
  | "bar"
  | "MPa"
  | "kPa"
  | "°C"
  | "ppm"
  | "mg/L"
  | "m³/h"
  | "kWh"
  | "MJ"
  | "GJ"
  | "kg"
  | "t"
  | "USD"
  | "IDR"
  | "kW"
  | "MW"
  | "A"
  | "Hz"
  | "h";

export type KPIUnit = {
  symbol: KPIUnitSymbol;
  displayName: string;
  category: KPIUnitCategory;
  /** SI or standard engineering notation hint */
  notation: string;
  /** Whether unit is plant-agnostic / multi-plant ready */
  multiPlant: boolean;
};

export const KPI_UNIT_REGISTRY: KPIUnit[] = [
  { symbol: "%", displayName: "Percent", category: "percentage", notation: "%", multiPlant: true },
  { symbol: "index", displayName: "Engineering Index", category: "score", notation: "index", multiPlant: true },
  { symbol: "score", displayName: "Score", category: "score", notation: "0–100", multiPlant: true },
  { symbol: "TPH", displayName: "Tonnes per Hour", category: "flow-steam", notation: "t/h", multiPlant: true },
  { symbol: "t/h", displayName: "Tonnes per Hour", category: "flow-steam", notation: "t/h", multiPlant: true },
  { symbol: "kg/h", displayName: "Kilograms per Hour", category: "flow-mass", notation: "kg/h", multiPlant: true },
  { symbol: "Nm³", displayName: "Normal Cubic Meters", category: "gas", notation: "Nm³", multiPlant: true },
  { symbol: "Nm³/h", displayName: "Normal Cubic Meters per Hour", category: "gas", notation: "Nm³/h", multiPlant: true },
  { symbol: "Nm³/ton", displayName: "Normal Cubic Meters per Tonne Steam", category: "gas", notation: "Nm³/ton", multiPlant: true },
  { symbol: "kg/t", displayName: "Kilograms per Tonne", category: "flow-mass", notation: "kg/t", multiPlant: true },
  { symbol: "bar", displayName: "Bar", category: "pressure", notation: "bar", multiPlant: true },
  { symbol: "MPa", displayName: "Megapascal", category: "pressure", notation: "MPa", multiPlant: true },
  { symbol: "kPa", displayName: "Kilopascal", category: "pressure", notation: "kPa", multiPlant: true },
  { symbol: "°C", displayName: "Degrees Celsius", category: "temperature", notation: "°C", multiPlant: true },
  { symbol: "ppm", displayName: "Parts per Million", category: "concentration", notation: "ppm", multiPlant: true },
  { symbol: "mg/L", displayName: "Milligrams per Liter", category: "chemical", notation: "mg/L", multiPlant: true },
  { symbol: "m³/h", displayName: "Cubic Meters per Hour", category: "flow-volume", notation: "m³/h", multiPlant: true },
  { symbol: "kWh", displayName: "Kilowatt-hour", category: "energy", notation: "kWh", multiPlant: true },
  { symbol: "MJ", displayName: "Megajoule", category: "energy", notation: "MJ", multiPlant: true },
  { symbol: "GJ", displayName: "Gigajoule", category: "energy", notation: "GJ", multiPlant: true },
  { symbol: "kg", displayName: "Kilogram", category: "mass", notation: "kg", multiPlant: true },
  { symbol: "t", displayName: "Tonne", category: "mass", notation: "t", multiPlant: true },
  { symbol: "USD", displayName: "US Dollar", category: "currency", notation: "USD", multiPlant: true },
  { symbol: "IDR", displayName: "Indonesian Rupiah", category: "currency", notation: "IDR", multiPlant: true },
  { symbol: "kW", displayName: "Kilowatt", category: "power", notation: "kW", multiPlant: true },
  { symbol: "MW", displayName: "Megawatt", category: "power", notation: "MW", multiPlant: true },
  { symbol: "A", displayName: "Ampere", category: "power", notation: "A", multiPlant: true },
  { symbol: "Hz", displayName: "Hertz", category: "power", notation: "Hz", multiPlant: true },
  { symbol: "h", displayName: "Hour", category: "time", notation: "h", multiPlant: true },
];

export function getKpiUnit(symbol: KPIUnitSymbol): KPIUnit | undefined {
  return KPI_UNIT_REGISTRY.find((u) => u.symbol === symbol);
}

export function getKpiUnitsByCategory(category: KPIUnitCategory): KPIUnit[] {
  return KPI_UNIT_REGISTRY.filter((u) => u.category === category);
}
