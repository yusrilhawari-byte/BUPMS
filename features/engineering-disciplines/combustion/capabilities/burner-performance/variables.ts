export type EngineeringVariable = { name: string; value: number; unit: string; description: string; };

export type BurnerPerformanceVariables = {
  turndownRatio: EngineeringVariable;
  flameStability: EngineeringVariable;
  ignitionReliability: EngineeringVariable;
  airFuelRatio: EngineeringVariable;
  operatingHours: EngineeringVariable;
};

export const BURNER_PERFORMANCE_SIMULATION_INPUT: BurnerPerformanceVariables = {
  turndownRatio: { name: "Turndown Ratio", value: 4.2, unit: ":1", description: "Engineering input for Burner Performance Analysis." },
  flameStability: { name: "Flame Stability Index", value: 78, unit: "%", description: "Engineering input for Burner Performance Analysis." },
  ignitionReliability: { name: "Ignition Reliability", value: 96, unit: "%", description: "Engineering input for Burner Performance Analysis." },
  airFuelRatio: { name: "Air-Fuel Ratio Deviation", value: 8.2, unit: "%", description: "Engineering input for Burner Performance Analysis." },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Engineering input for Burner Performance Analysis." },
};
