export type EngineeringVariable = { name: string; value: number; unit: string; description: string; available: boolean; };
export type ConductivityManagementVariables = Record<string, EngineeringVariable>;
export const CONDUCTIVITY_MANAGEMENT_SIMULATION_INPUT: ConductivityManagementVariables = {
  inletHardness: { name: "Inlet Hardness", value: 180, unit: "ppm", description: "Raw water inlet hardness.", available: true },
  outletHardness: { name: "Outlet Hardness", value: 8, unit: "ppm", description: "Softener outlet hardness.", available: true },
  softenerCapacity: { name: "Softener Service Capacity", value: 72, unit: "%", description: "Available softener capacity.", available: true },
  regenerationEfficiency: { name: "Regeneration Efficiency", value: 78, unit: "%", description: "Last regeneration efficiency.", available: true },
  treatedWaterQuality: { name: "Treated Water Quality", value: 82, unit: "index", description: "Treated water quality index.", available: true },
  resinExhaustion: { name: "Resin Exhaustion", value: 68, unit: "%", description: "Resin exhaustion level.", available: true },
  resinFouling: { name: "Resin Fouling Index", value: 38, unit: "index", description: "Resin fouling indicator.", available: true },
  resinUtilization: { name: "Resin Utilization", value: 74, unit: "%", description: "Resin bed utilization.", available: true },
  feedwaterConductivity: { name: "Feedwater Conductivity", value: 12, unit: "µS/cm", description: "Feedwater conductivity.", available: true },
  boilerConductivity: { name: "Boiler Conductivity", value: 4200, unit: "µS/cm", description: "Boiler water conductivity.", available: true },
  targetConductivity: { name: "Target Conductivity", value: 3500, unit: "µS/cm", description: "Conductivity control target.", available: true },
  makeupPh: { name: "Make-up pH", value: 7.2, unit: "pH", description: "Makeup water pH.", available: true },
  feedwaterPh: { name: "Feedwater pH", value: 7.6, unit: "pH", description: "Feedwater pH.", available: true },
  boilerPh: { name: "Boiler Water pH", value: 10.8, unit: "pH", description: "Boiler water pH.", available: true },
  oxygenScavengerDose: { name: "Oxygen Scavenger Dose", value: 115, unit: "%", description: "Oxygen scavenger dosing.", available: true },
  phosphateDose: { name: "Phosphate Dose", value: 108, unit: "%", description: "Phosphate program dosing.", available: true },
  alkalinityDose: { name: "Alkalinity Dose", value: 112, unit: "%", description: "Alkalinity dosing.", available: true },
  sulfiteDose: { name: "Sulfite Dose", value: 105, unit: "%", description: "Sulfite program dosing.", available: true },
  amineDose: { name: "Amine Dose", value: 98, unit: "%", description: "Amine program dosing.", available: true },
  continuousBlowdown: { name: "Continuous Blowdown", value: 1.2, unit: "%", description: "Continuous blowdown rate.", available: true },
  manualBlowdown: { name: "Manual Blowdown", value: 0.4, unit: "%", description: "Manual blowdown rate.", available: true },
  blowdownRate: { name: "Blowdown Rate", value: 1.6, unit: "%", description: "Total blowdown rate.", available: true },
  blowdownLoss: { name: "Blowdown Loss Index", value: 73, unit: "index", description: "Blowdown optimization index.", available: true },
  cyclesOfConcentration: { name: "Cycles Of Concentration", value: 4.8, unit: "ratio", description: "Concentration ratio.", available: true },
  makeupWaterRatio: { name: "Makeup Water Ratio", value: 22, unit: "%", description: "Makeup water dependency.", available: true },
  dissolvedOxygen: { name: "Dissolved Oxygen", value: 18, unit: "ppb", description: "Dissolved oxygen in feedwater.", available: true },
  deaeratorEffectiveness: { name: "Deaerator Effectiveness", value: 0.71, unit: "fraction", description: "Deaerator performance fraction.", available: true },
  feedwaterTemperature: { name: "Feedwater Temperature", value: 102, unit: "°C", description: "Deaerator outlet temperature.", available: true },
  condensateReturn: { name: "Condensate Return", value: 72, unit: "%", description: "Condensate return ratio.", available: true },
  chemicalConsumption: { name: "Chemical Consumption", value: 118, unit: "%", description: "Chemical consumption vs baseline.", available: true },
  boilerEfficiency: { name: "Boiler Efficiency", value: 86, unit: "%", description: "Boiler thermal efficiency.", available: true },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Shift operating hours.", available: true },
};
export function countAvailableVariables(v: ConductivityManagementVariables): number {
  return Object.values(v).filter((x) => x.available !== false).length;
}
