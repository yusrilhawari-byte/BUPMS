/**
 * Centralized engineering unit dictionary.
 * No calculations — metadata and SI conversion placeholders only.
 */

export type UnitCategory =
  | "pressure"
  | "temperature"
  | "flow"
  | "steam"
  | "gas"
  | "water"
  | "energy"
  | "power"
  | "electrical"
  | "chemical"
  | "mass"
  | "volume"
  | "time";

export type EngineeringUnit = {
  symbol: string;
  displayName: string;
  category: UnitCategory;
  /** Placeholder — multiplier to convert to SI base unit */
  siConversionFactor: number | null;
  /** Placeholder — SI base unit symbol */
  siBaseUnit: string | null;
};

export const ENGINEERING_UNITS: EngineeringUnit[] = [
  // Pressure
  { symbol: "bar", displayName: "Bar", category: "pressure", siConversionFactor: 100000, siBaseUnit: "Pa" },
  { symbol: "kPa", displayName: "Kilopascal", category: "pressure", siConversionFactor: 1000, siBaseUnit: "Pa" },
  { symbol: "MPa", displayName: "Megapascal", category: "pressure", siConversionFactor: 1000000, siBaseUnit: "Pa" },
  { symbol: "psi", displayName: "Pounds per Square Inch", category: "pressure", siConversionFactor: null, siBaseUnit: "Pa" },

  // Temperature
  { symbol: "°C", displayName: "Degrees Celsius", category: "temperature", siConversionFactor: null, siBaseUnit: "K" },
  { symbol: "°F", displayName: "Degrees Fahrenheit", category: "temperature", siConversionFactor: null, siBaseUnit: "K" },
  { symbol: "K", displayName: "Kelvin", category: "temperature", siConversionFactor: 1, siBaseUnit: "K" },

  // Flow
  { symbol: "m³/h", displayName: "Cubic Meters per Hour", category: "flow", siConversionFactor: null, siBaseUnit: "m³/s" },
  { symbol: "L/min", displayName: "Liters per Minute", category: "flow", siConversionFactor: null, siBaseUnit: "m³/s" },
  { symbol: "GPM", displayName: "Gallons per Minute", category: "flow", siConversionFactor: null, siBaseUnit: "m³/s" },

  // Steam
  { symbol: "t/h", displayName: "Tonnes per Hour", category: "steam", siConversionFactor: null, siBaseUnit: "kg/s" },
  { symbol: "kg/h", displayName: "Kilograms per Hour", category: "steam", siConversionFactor: null, siBaseUnit: "kg/s" },
  { symbol: "lb/h", displayName: "Pounds per Hour", category: "steam", siConversionFactor: null, siBaseUnit: "kg/s" },

  // Gas
  { symbol: "Nm³/h", displayName: "Normal Cubic Meters per Hour", category: "gas", siConversionFactor: null, siBaseUnit: "m³/s" },
  { symbol: "kg/t", displayName: "Kilograms per Tonne", category: "gas", siConversionFactor: null, siBaseUnit: null },

  // Water
  { symbol: "µS/cm", displayName: "Microsiemens per Centimeter", category: "water", siConversionFactor: null, siBaseUnit: null },
  { symbol: "ppm", displayName: "Parts per Million", category: "water", siConversionFactor: null, siBaseUnit: null },
  { symbol: "ppb", displayName: "Parts per Billion", category: "water", siConversionFactor: null, siBaseUnit: null },

  // Energy
  { symbol: "kJ", displayName: "Kilojoule", category: "energy", siConversionFactor: 1000, siBaseUnit: "J" },
  { symbol: "MJ", displayName: "Megajoule", category: "energy", siConversionFactor: 1000000, siBaseUnit: "J" },
  { symbol: "kWh", displayName: "Kilowatt-hour", category: "energy", siConversionFactor: 3600000, siBaseUnit: "J" },
  { symbol: "GJ", displayName: "Gigajoule", category: "energy", siConversionFactor: 1000000000, siBaseUnit: "J" },

  // Power
  { symbol: "kW", displayName: "Kilowatt", category: "power", siConversionFactor: 1000, siBaseUnit: "W" },
  { symbol: "MW", displayName: "Megawatt", category: "power", siConversionFactor: 1000000, siBaseUnit: "W" },

  // Electrical
  { symbol: "V", displayName: "Volt", category: "electrical", siConversionFactor: 1, siBaseUnit: "V" },
  { symbol: "A", displayName: "Ampere", category: "electrical", siConversionFactor: 1, siBaseUnit: "A" },
  { symbol: "Hz", displayName: "Hertz", category: "electrical", siConversionFactor: 1, siBaseUnit: "Hz" },

  // Chemical
  { symbol: "mg/L", displayName: "Milligrams per Liter", category: "chemical", siConversionFactor: null, siBaseUnit: null },
  { symbol: "kg", displayName: "Kilogram", category: "chemical", siConversionFactor: 1, siBaseUnit: "kg" },

  // Mass
  { symbol: "t", displayName: "Tonne", category: "mass", siConversionFactor: 1000, siBaseUnit: "kg" },
  { symbol: "g", displayName: "Gram", category: "mass", siConversionFactor: 0.001, siBaseUnit: "kg" },

  // Volume
  { symbol: "m³", displayName: "Cubic Meter", category: "volume", siConversionFactor: 1, siBaseUnit: "m³" },
  { symbol: "L", displayName: "Liter", category: "volume", siConversionFactor: 0.001, siBaseUnit: "m³" },

  // Time
  { symbol: "s", displayName: "Second", category: "time", siConversionFactor: 1, siBaseUnit: "s" },
  { symbol: "min", displayName: "Minute", category: "time", siConversionFactor: 60, siBaseUnit: "s" },
  { symbol: "h", displayName: "Hour", category: "time", siConversionFactor: 3600, siBaseUnit: "s" },
];

export function getUnitBySymbol(symbol: string): EngineeringUnit | undefined {
  return ENGINEERING_UNITS.find((unit) => unit.symbol === symbol);
}

export function getUnitsByCategory(category: UnitCategory): EngineeringUnit[] {
  return ENGINEERING_UNITS.filter((unit) => unit.category === category);
}
