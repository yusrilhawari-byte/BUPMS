import type { GasMeasurementConfig } from "@/features/engineering-gas-measurement/types/gas-measurement.types";

/** Dresser G650 + miniELCOR (AGA8-G2) — Plant A boiler house default. */
export const PLANT_A_GAS_MEASUREMENT_CONFIG: GasMeasurementConfig = {
  id: "gas-config-plant-a-boiler-house",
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
  engineeringNotes:
    "Primary volume (Vm) equals actual volume (m³). Base volume (Vb) is standard volume at 14.7 psi (101.325 kPa) and 60°F (15.56°C) per miniELCOR AGA8-G2 correction.",
};

const CONFIG_BY_PLANT: Record<string, GasMeasurementConfig> = {
  [PLANT_A_GAS_MEASUREMENT_CONFIG.plantId]: PLANT_A_GAS_MEASUREMENT_CONFIG,
};

export function getGasMeasurementConfig(plantId: string): GasMeasurementConfig {
  return CONFIG_BY_PLANT[plantId] ?? PLANT_A_GAS_MEASUREMENT_CONFIG;
}

export function resolveGasMeasurementConfig(
  plantId: string,
  overrides?: Partial<GasMeasurementConfig>
): GasMeasurementConfig {
  return {
    ...getGasMeasurementConfig(plantId),
    ...overrides,
  };
}

/** Presets for multi-plant base temperature support (0°C, 15°C, 20°C). */
export const BASE_TEMPERATURE_PRESETS = {
  "0C": { referenceTemperatureC: 0, label: "Normal volume base (0°C)" },
  "15C": { referenceTemperatureC: 15, label: "ISO base (15°C)" },
  "15.56C": { referenceTemperatureC: 15.56, label: "AGA base (60°F / 15.56°C)" },
  "20C": { referenceTemperatureC: 20, label: "European reference (20°C)" },
} as const;
