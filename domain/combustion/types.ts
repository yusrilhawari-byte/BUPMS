export type ExcessAirInput = {
  measuredOxygenPercent: number;
  fuelType: string;
};

export type ExcessAirResult = {
  excessAirPercent: number;
};

export type OxygenCorrectionInput = {
  measuredOxygenPercent: number;
  targetOxygenPercent: number;
  currentEfficiency: number;
};

export type OxygenCorrectionResult = {
  correctedEfficiency: number;
  efficiencyDelta: number;
};

export type CombustionEfficiencyInput = {
  fuelEnergyInput: number;
  usefulHeatOutput: number;
  flueGasLoss: number;
};

export type CombustionEfficiencyResult = {
  combustionEfficiencyPercent: number;
};

export type FlueGasLossInput = {
  flueGasTemperature: number;
  ambientTemperature: number;
  excessAirPercent: number;
  co2Percent: number;
};

export type FlueGasLossResult = {
  flueGasLossPercent: number;
};
