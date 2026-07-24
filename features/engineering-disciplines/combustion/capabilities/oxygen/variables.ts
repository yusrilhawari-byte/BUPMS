export type EngineeringVariable = { name: string; value: number; unit: string; description: string; };

export type OxygenVariables = {
  o2Measured: EngineeringVariable;
  o2Target: EngineeringVariable;
  stackTemperature: EngineeringVariable;
  boilerLoad: EngineeringVariable;
  operatingHours: EngineeringVariable;
};

export const OXYGEN_SIMULATION_INPUT: OxygenVariables = {
  o2Measured: { name: "Flue Gas O₂", value: 4.2, unit: "%", description: "Engineering input for O₂ Analysis." },
  o2Target: { name: "Target O₂", value: 3.5, unit: "%", description: "Engineering input for O₂ Analysis." },
  stackTemperature: { name: "Stack Temperature", value: 218, unit: "°C", description: "Engineering input for O₂ Analysis." },
  boilerLoad: { name: "Boiler Load", value: 95.1, unit: "%", description: "Engineering input for O₂ Analysis." },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Engineering input for O₂ Analysis." },
};
