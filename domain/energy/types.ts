export type SECInput = {
  energyConsumption: number;
  productionOutput: number;
};

export type SECResult = {
  sec: number;
};

export type EnPIInput = {
  baselineEnergy: number;
  currentEnergy: number;
  baselineProduction: number;
  currentProduction: number;
};

export type EnPIResult = {
  enpi: number;
  improvementPercent: number;
};

export type COPInput = {
  usefulHeatOutput: number;
  electricalPowerInput: number;
};

export type COPResult = {
  cop: number;
};

export type HeatRecoveryInput = {
  wasteHeatAvailable: number;
  recoveredHeat: number;
};

export type HeatRecoveryResult = {
  recoveryEfficiencyPercent: number;
};

export type EnergySavingInput = {
  baselineConsumption: number;
  currentConsumption: number;
  energyCostPerUnit: number;
};

export type EnergySavingResult = {
  savingAmount: number;
  savingCost: number;
  savingPercent: number;
};
