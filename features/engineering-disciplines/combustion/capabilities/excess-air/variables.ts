export type EngineeringVariable = { name: string; value: number; unit: string; description: string; };

export type ExcessAirVariables = {
  o2Measured: EngineeringVariable;
  o2Target: EngineeringVariable;
  airFlow: EngineeringVariable;
  fuelFlow: EngineeringVariable;
  operatingHours: EngineeringVariable;
};

export const EXCESS_AIR_SIMULATION_INPUT: ExcessAirVariables = {
  o2Measured: { name: "Measured O₂", value: 4.2, unit: "%", description: "Engineering input for Excess Air Analysis." },
  o2Target: { name: "Target O₂", value: 3.5, unit: "%", description: "Engineering input for Excess Air Analysis." },
  airFlow: { name: "Combustion Air Flow", value: 12500, unit: "Nm³/h", description: "Engineering input for Excess Air Analysis." },
  fuelFlow: { name: "Fuel Flow", value: 2680, unit: "Nm³/h", description: "Engineering input for Excess Air Analysis." },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Engineering input for Excess Air Analysis." },
};
