import type { GasMeasurementConfig } from "@/features/engineering-gas-measurement/types/gas-measurement.types";

export type EngineeringVariable = {
  code: string;
  name: string;
  value: number;
  unit: string;
  source: string;
};

export type GasMeasurementVariables = {
  currentTotalizer: EngineeringVariable;
  previousTotalizer: EngineeringVariable;
  intervalHours: EngineeringVariable;
  steamProduction: EngineeringVariable;
  config: GasMeasurementConfig;
};

export const GAS_MEASUREMENT_SIMULATION_INPUT: GasMeasurementVariables = {
  currentTotalizer: {
    code: "GAS.METER.TOTALIZER.VB",
    name: "Base Totalizer (Vb)",
    value: 128450,
    unit: "Sm3",
    source: "miniELCOR",
  },
  previousTotalizer: {
    code: "GAS.METER.TOTALIZER.VB.PREV",
    name: "Previous Base Totalizer",
    value: 128038,
    unit: "Sm3",
    source: "System",
  },
  intervalHours: {
    code: "GAS.METER.INTERVAL.H",
    name: "Observation Interval",
    value: 2,
    unit: "h",
    source: "Logsheet",
  },
  steamProduction: {
    code: "BLR.STEAM.FLOW",
    name: "Steam Production",
    value: 42.8,
    unit: "t/h",
    source: "SCADA",
  },
  config: {
    id: "gas-config-simulation",
    plantId: "plant-a-utility",
    measurementType: "base-volume",
    referencePressureKPa: 101.325,
    referenceTemperatureC: 15.56,
    normalReferenceTemperatureC: 0,
    compressibilityMethod: "AGA8-G2",
    baseCompressibility: 1.0,
    heatingValue: 38500,
    heatingValueUnit: "kJ/Sm3",
    timeIntervalHours: 2,
    engineeringUnit: "Sm3",
    meterModel: "Dresser G650",
    converterModel: "miniELCOR",
    conversionStandard: "AGA8-G2",
  },
};
