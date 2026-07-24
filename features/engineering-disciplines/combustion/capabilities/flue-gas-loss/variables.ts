export type EngineeringVariable = { name: string; value: number; unit: string; description: string; };

export type FlueGasLossVariables = {
  stackTemperature: EngineeringVariable;
  ambientTemperature: EngineeringVariable;
  excessAir: EngineeringVariable;
  co2Measured: EngineeringVariable;
  operatingHours: EngineeringVariable;
};

export const FLUE_GAS_LOSS_SIMULATION_INPUT: FlueGasLossVariables = {
  stackTemperature: { name: "Stack Temperature", value: 218, unit: "°C", description: "Engineering input for Flue Gas Loss Analysis." },
  ambientTemperature: { name: "Ambient Temperature", value: 32, unit: "°C", description: "Engineering input for Flue Gas Loss Analysis." },
  excessAir: { name: "Excess Air", value: 28.4, unit: "%", description: "Engineering input for Flue Gas Loss Analysis." },
  co2Measured: { name: "Flue Gas CO₂", value: 10.2, unit: "%", description: "Engineering input for Flue Gas Loss Analysis." },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Engineering input for Flue Gas Loss Analysis." },
};
