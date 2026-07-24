export type EngineeringVariable = { name: string; value: number; unit: string; description: string; };

export type CarbonDioxideVariables = {
  co2Measured: EngineeringVariable;
  co2Target: EngineeringVariable;
  o2Measured: EngineeringVariable;
  boilerLoad: EngineeringVariable;
  operatingHours: EngineeringVariable;
};

export const CARBON_DIOXIDE_SIMULATION_INPUT: CarbonDioxideVariables = {
  co2Measured: { name: "Flue Gas CO₂", value: 10.2, unit: "%", description: "Engineering input for CO₂ Analysis." },
  co2Target: { name: "Target CO₂", value: 11, unit: "%", description: "Engineering input for CO₂ Analysis." },
  o2Measured: { name: "Flue Gas O₂", value: 4.2, unit: "%", description: "Engineering input for CO₂ Analysis." },
  boilerLoad: { name: "Boiler Load", value: 95.1, unit: "%", description: "Engineering input for CO₂ Analysis." },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Engineering input for CO₂ Analysis." },
};
