export type EngineeringVariable = { name: string; value: number; unit: string; description: string; };

export type StackLossVariables = {
  stackTemperature: EngineeringVariable;
  ambientTemperature: EngineeringVariable;
  flueGasFlow: EngineeringVariable;
  fuelInput: EngineeringVariable;
  operatingHours: EngineeringVariable;
};

export const STACK_LOSS_SIMULATION_INPUT: StackLossVariables = {
  stackTemperature: { name: "Stack Temperature", value: 218, unit: "°C", description: "Engineering input for Stack Heat Loss Analysis." },
  ambientTemperature: { name: "Ambient Temperature", value: 32, unit: "°C", description: "Engineering input for Stack Heat Loss Analysis." },
  flueGasFlow: { name: "Flue Gas Flow", value: 18500, unit: "Nm³/h", description: "Engineering input for Stack Heat Loss Analysis." },
  fuelInput: { name: "Fuel Energy Input", value: 160000, unit: "kJ/h", description: "Engineering input for Stack Heat Loss Analysis." },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Engineering input for Stack Heat Loss Analysis." },
};
