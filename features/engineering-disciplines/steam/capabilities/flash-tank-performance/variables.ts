export type EngineeringVariable = { name: string; value: number; unit: string; description: string; available: boolean; };
export type FlashTankPerformanceVariables = Record<string, EngineeringVariable>;
export const FLASH_TANK_PERFORMANCE_SIMULATION_INPUT: FlashTankPerformanceVariables = {
  steamProduction: { name: "Steam Production", value: 42.8, unit: "t/h", description: "Main steam production rate.", available: true },
  steamFlow: { name: "Steam Flow", value: 42.8, unit: "t/h", description: "Steam flow at boiler outlet.", available: true },
  steamPressure: { name: "Steam Pressure", value: 18.5, unit: "bar", description: "Main steam pressure at boiler.", available: true },
  steamTemperature: { name: "Steam Temperature", value: 385, unit: "°C", description: "Main steam temperature.", available: true },
  steamHeaderPressure: { name: "Steam Header Pressure", value: 17.2, unit: "bar", description: "Plant steam header pressure.", available: true },
  steamHeaderTemperature: { name: "Steam Header Temperature", value: 382, unit: "°C", description: "Plant steam header temperature.", available: true },
  steamDemand: { name: "Steam Demand", value: 45.2, unit: "t/h", description: "Plant steam demand.", available: true },
  steamConsumption: { name: "Steam Consumption", value: 42.8, unit: "t/h", description: "Actual steam consumption.", available: true },
  steamQuality: { name: "Steam Quality", value: 96.5, unit: "%", description: "Steam quality index.", available: true },
  steamDrynessFraction: { name: "Steam Dryness Fraction", value: 0.965, unit: "fraction", description: "Steam dryness fraction.", available: true },
  flashTankPressure: { name: "Flash Tank Pressure", value: 1.2, unit: "bar", description: "Flash tank operating pressure.", available: true },
  flashTankTemperature: { name: "Flash Tank Temperature", value: 118, unit: "°C", description: "Flash tank temperature.", available: true },
  flashSteamRecovery: { name: "Flash Steam Recovery", value: 2.1, unit: "t/h", description: "Recovered flash steam.", available: true },
  condensateReturn: { name: "Condensate Return", value: 33.4, unit: "t/h", description: "Condensate return flow.", available: true },
  boilerLoad: { name: "Boiler Load", value: 95.1, unit: "%", description: "Boiler load percentage.", available: true },
  feedwaterFlow: { name: "Feedwater Flow", value: 42.8, unit: "t/h", description: "Feedwater flow to boiler.", available: true },
  feedwaterTemperature: { name: "Feedwater Temperature", value: 104, unit: "°C", description: "Economizer outlet temperature.", available: true },
  specificGasConsumption: { name: "Specific Gas Consumption", value: 87.2, unit: "Nm³/ton", description: "Gas per ton steam.", available: true },
  fuelConsumption: { name: "Fuel Consumption", value: 3735, unit: "Nm³/h", description: "Total fuel consumption.", available: true },
  boilerPressure: { name: "Boiler Pressure", value: 18.5, unit: "bar", description: "Boiler drum/outlet pressure.", available: true },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Shift operating hours.", available: true },
};
export function countAvailableVariables(v: FlashTankPerformanceVariables): number {
  return Object.values(v).filter((x) => x.available !== false).length;
}
