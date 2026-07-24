export type EngineeringVariable = { name: string; value: number; unit: string; description: string; };

export type CombustionEfficiencyVariables = {
  fuelInput: EngineeringVariable;
  usefulHeat: EngineeringVariable;
  flueGasLoss: EngineeringVariable;
  boilerLoad: EngineeringVariable;
  operatingHours: EngineeringVariable;
};

export const COMBUSTION_EFFICIENCY_SIMULATION_INPUT: CombustionEfficiencyVariables = {
  fuelInput: { name: "Fuel Energy Input", value: 42892, unit: "kJ/kg", description: "Engineering input for Combustion Efficiency Analysis." },
  usefulHeat: { name: "Useful Heat Output", value: 40380, unit: "kJ/kg", description: "Engineering input for Combustion Efficiency Analysis." },
  flueGasLoss: { name: "Flue Gas Loss", value: 5.8, unit: "%", description: "Engineering input for Combustion Efficiency Analysis." },
  boilerLoad: { name: "Boiler Load", value: 95.1, unit: "%", description: "Engineering input for Combustion Efficiency Analysis." },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Engineering input for Combustion Efficiency Analysis." },
};
