/**
 * Input parameters for boiler efficiency calculation.
 * TODO: Refine fields when ASME/industry standard is selected.
 */
export type BoilerEfficiencyInput = {
  fuelEnergyInput: number;
  steamEnergyOutput: number;
};

export type BoilerEfficiencyResult = {
  efficiencyPercent: number;
};

/**
 * Input parameters for steam generation calculation.
 */
export type SteamGenerationInput = {
  steamFlowRate: number;
  operatingHours: number;
};

export type SteamGenerationResult = {
  totalSteamGenerated: number;
};

/**
 * Input parameters for specific gas consumption (SGC).
 */
export type SpecificGasConsumptionInput = {
  fuelConsumption: number;
  steamGenerated: number;
};

export type SpecificGasConsumptionResult = {
  sgc: number;
};

/**
 * Input parameters for boiler load calculation.
 */
export type BoilerLoadInput = {
  currentSteamOutput: number;
  designCapacity: number;
};

export type BoilerLoadResult = {
  loadPercent: number;
};

/**
 * Input parameters for stack loss estimation.
 */
export type StackLossInput = {
  flueGasTemperature: number;
  ambientTemperature: number;
  flueGasFlowRate: number;
};

export type StackLossResult = {
  stackLossPercent: number;
};

/**
 * Input parameters for radiation loss estimation.
 */
export type RadiationLossInput = {
  surfaceArea: number;
  surfaceTemperature: number;
  ambientTemperature: number;
};

export type RadiationLossResult = {
  radiationLossPercent: number;
};
