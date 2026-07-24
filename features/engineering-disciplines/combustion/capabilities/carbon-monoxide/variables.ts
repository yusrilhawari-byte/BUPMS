export type EngineeringVariable = { name: string; value: number; unit: string; description: string; };

export type CarbonMonoxideVariables = {
  coMeasured: EngineeringVariable;
  coTarget: EngineeringVariable;
  o2Measured: EngineeringVariable;
  burnerLoad: EngineeringVariable;
  operatingHours: EngineeringVariable;
};

export const CARBON_MONOXIDE_SIMULATION_INPUT: CarbonMonoxideVariables = {
  coMeasured: { name: "Flue Gas CO", value: 45, unit: "ppm", description: "Engineering input for CO Analysis." },
  coTarget: { name: "Target CO", value: 25, unit: "ppm", description: "Engineering input for CO Analysis." },
  o2Measured: { name: "Flue Gas O₂", value: 4.2, unit: "%", description: "Engineering input for CO Analysis." },
  burnerLoad: { name: "Burner Load", value: 95.1, unit: "%", description: "Engineering input for CO Analysis." },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Engineering input for CO Analysis." },
};
