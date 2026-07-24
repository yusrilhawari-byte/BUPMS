export type EngineeringVariable = { name: string; value: number; unit: string; description: string; available: boolean; };
export type EconomizerPerformanceVariables = Record<string, EngineeringVariable>;
export const ECONOMIZER_PERFORMANCE_SIMULATION_INPUT: EconomizerPerformanceVariables = {
  feedwaterFlow: { name: "Feedwater Flow", value: 42.8, unit: "t/h", description: "Feedwater mass flow to boiler.", available: true },
  feedwaterTemperature: { name: "Feedwater Temperature", value: 104, unit: "°C", description: "Economizer outlet temperature.", available: true },
  feedwaterPressure: { name: "Feedwater Pressure", value: 12.4, unit: "bar", description: "Feedwater header pressure.", available: true },
  pumpCurrent: { name: "Pump Current", value: 68, unit: "A", description: "Feedwater pump motor current.", available: true },
  pumpFrequency: { name: "Pump Frequency", value: 48.2, unit: "Hz", description: "VFD output frequency.", available: true },
  pumpRpm: { name: "Pump RPM", value: 2890, unit: "rpm", description: "Pump shaft speed.", available: true },
  pumpDischargePressure: { name: "Pump Discharge Pressure", value: 14.2, unit: "bar", description: "Pump discharge pressure.", available: true },
  pumpDifferentialPressure: { name: "Pump Differential Pressure", value: 3.8, unit: "bar", description: "Pump suction to discharge delta.", available: true },
  economizerInletTemp: { name: "Economizer Inlet Temperature", value: 88, unit: "°C", description: "Feedwater entering economizer.", available: true },
  economizerOutletTemp: { name: "Economizer Outlet Temperature", value: 104, unit: "°C", description: "Feedwater leaving economizer.", available: true },
  economizerEffectiveness: { name: "Economizer Effectiveness", value: 82, unit: "%", description: "Heat recovery effectiveness.", available: true },
  deaeratorTemperature: { name: "Deaerator Temperature", value: 142, unit: "°C", description: "Deaerator storage temperature.", available: true },
  deaeratorPressure: { name: "Deaerator Pressure", value: 1.8, unit: "bar", description: "Deaerator operating pressure.", available: true },
  feedwaterTankLevel: { name: "Feedwater Tank Level", value: 72, unit: "%", description: "Deaerator storage level.", available: true },
  condensateReturnFlow: { name: "Condensate Return Flow", value: 33.4, unit: "t/h", description: "Returned condensate flow.", available: true },
  condensateReturnTemp: { name: "Condensate Return Temperature", value: 98, unit: "°C", description: "Condensate return temperature.", available: true },
  makeupWaterFlow: { name: "Makeup Water Flow", value: 9.4, unit: "t/h", description: "Treated makeup water flow.", available: true },
  steamProduction: { name: "Steam Production", value: 42.8, unit: "t/h", description: "Main steam production rate.", available: true },
  specificGasConsumption: { name: "Specific Gas Consumption", value: 87.2, unit: "Nm³/ton", description: "Gas per ton steam — cross-reference.", available: true },
  boilerLoad: { name: "Boiler Load", value: 95.1, unit: "%", description: "Boiler load percentage.", available: true },
  boilerPressure: { name: "Boiler Pressure", value: 18.5, unit: "bar", description: "Main steam pressure.", available: true },
  boilerSteamFlow: { name: "Boiler Steam Flow", value: 42.8, unit: "t/h", description: "Steam flow at boiler outlet.", available: true },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Shift operating hours.", available: true },
};
export function countAvailableVariables(v: EconomizerPerformanceVariables): number {
  return Object.values(v).filter((x) => x.available !== false).length;
}
