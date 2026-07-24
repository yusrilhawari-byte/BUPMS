export type CyclesOfConcentrationInput = {
  makeupWaterConductivity: number;
  boilerWaterConductivity: number;
};

export type CyclesOfConcentrationResult = {
  cycles: number;
};

export type BlowdownRateInput = {
  steamGenerationRate: number;
  cyclesOfConcentration: number;
};

export type BlowdownRateResult = {
  blowdownRate: number;
};

export type CondensateReturnInput = {
  condensateReturned: number;
  totalSteamProduced: number;
};

export type CondensateReturnResult = {
  returnPercent: number;
};

export type SoftenerCapacityInput = {
  resinVolume: number;
  hardnessInGrains: number;
  flowRate: number;
};

export type SoftenerCapacityResult = {
  capacityGallons: number;
  timeToExhaustionHours: number;
};

export type ChemicalConsumptionInput = {
  blowdownRate: number;
  chemicalDosagePpm: number;
  operatingHours: number;
};

export type ChemicalConsumptionResult = {
  totalChemicalKg: number;
};
