import type { EngineeringCalculationMetadata } from "./engineering-metadata.types";

/** Volume basis reported by the plant gas meter / volume converter. */
export type GasMeasurementType = "actual-volume" | "base-volume" | "normal-volume";

/** Compressibility correction method — AGA8-G2 for Dresser G650 / miniELCOR. */
export type CompressibilityMethod = "AGA8-G2" | "fixed" | "ideal-gas";

export type GasHeatingValueUnit = "kJ/Sm3" | "kJ/Nm3" | "MMBTU/scf";

/** Plant-level gas measurement configuration — no hardcoded base conditions. */
export type GasMeasurementConfig = {
  id: string;
  plantId: string;
  measurementType: GasMeasurementType;
  referencePressureKPa: number;
  referenceTemperatureC: number;
  normalReferenceTemperatureC: number;
  compressibilityMethod: CompressibilityMethod;
  baseCompressibility: number;
  heatingValue: number;
  heatingValueUnit: GasHeatingValueUnit;
  timeIntervalHours: number;
  engineeringUnit: string;
  meterModel?: string;
  converterModel?: string;
  conversionStandard?: string;
  engineeringNotes?: string;
};

export type VolumeConversionInput = {
  volume: number;
  sourceMeasurementType: GasMeasurementType;
  targetMeasurementType: GasMeasurementType;
  actualPressureKPa?: number;
  actualTemperatureC?: number;
  actualCompressibility?: number;
};

export type VolumeConversionResult = {
  convertedVolume: number;
  sourceUnit: string;
  targetUnit: string;
  formula: string;
  variables: Record<string, number>;
  metadata: EngineeringCalculationMetadata;
};

export type FuelConsumptionInput = {
  currentTotalizer: number;
  previousTotalizer: number | null;
  intervalHours: number;
  timestamp?: string;
  rawMeterReading?: number;
  primaryVolume?: number;
};

export type FuelConsumptionValidation = {
  isValid: boolean;
  warnings: string[];
  errors: string[];
};

export type FuelConsumptionResult = {
  gasUsage: number;
  averageFlow: number;
  gasUsagePerHour: number;
  unit: string;
  flowUnit: string;
  validation: FuelConsumptionValidation;
  formula: string;
  metadata: EngineeringCalculationMetadata;
};

export type GasMeasurementPipelineInput = {
  config: GasMeasurementConfig;
  fuelInput: FuelConsumptionInput;
  volumeInput?: VolumeConversionInput;
  steamProductionTonPerH?: number;
  boilerEfficiencyPercent?: number;
};

export type GasMeasurementPipelineResult = {
  fuelConsumption: FuelConsumptionResult;
  baseVolume?: VolumeConversionResult;
  normalVolume?: VolumeConversionResult;
  equivalentNm3PerHour?: number;
  fuelEnergyMJ?: number;
  fuelEnergyMMBTU?: number;
  specificFuelConsumption?: number;
  boilerEfficiencyPercent?: number;
  evidenceChainId: string;
};
