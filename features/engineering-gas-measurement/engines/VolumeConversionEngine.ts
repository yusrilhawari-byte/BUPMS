import { celsiusToKelvin } from "@/features/engineering-calculation/shared/unit-conversion.helper";
import { buildEngineeringMetadata } from "@/features/engineering-gas-measurement/metadata/engineering-metadata.builder";
import type {
  GasMeasurementConfig,
  VolumeConversionInput,
  VolumeConversionResult,
} from "@/features/engineering-gas-measurement/types/gas-measurement.types";

function resolveCompressibility(
  config: GasMeasurementConfig,
  actualCompressibility?: number
): { actualZ: number; baseZ: number } {
  const baseZ = config.baseCompressibility;

  switch (config.compressibilityMethod) {
    case "fixed":
      return { actualZ: baseZ, baseZ };
    case "ideal-gas":
      return { actualZ: 1, baseZ: 1 };
    case "AGA8-G2":
    default:
      return {
        actualZ: actualCompressibility ?? baseZ,
        baseZ,
      };
  }
}

function measurementTypeLabel(type: GasMeasurementConfig["measurementType"]): string {
  switch (type) {
    case "actual-volume":
      return "m³";
    case "base-volume":
      return "Sm³";
    case "normal-volume":
      return "Nm³";
    default:
      return "m³";
  }
}

function resolveReferenceTemperatureC(
  measurementType: GasMeasurementConfig["measurementType"],
  config: GasMeasurementConfig
): number {
  if (measurementType === "normal-volume") {
    return config.normalReferenceTemperatureC;
  }
  if (measurementType === "base-volume") {
    return config.referenceTemperatureC;
  }
  return config.referenceTemperatureC;
}

/**
 * Converts gas volume between actual (m³), base (Sm³), and normal (Nm³) bases.
 * Uses configurable reference pressure/temperature — no hardcoded plant constants.
 */
export function convertGasVolume(
  input: VolumeConversionInput,
  config: GasMeasurementConfig
): VolumeConversionResult {
  const sourceUnit = measurementTypeLabel(input.sourceMeasurementType);
  const targetUnit = measurementTypeLabel(input.targetMeasurementType);

  if (input.sourceMeasurementType === input.targetMeasurementType) {
    return {
      convertedVolume: input.volume,
      sourceUnit,
      targetUnit,
      formula: "V_target = V_source (same measurement basis)",
      variables: { V_source: input.volume },
      metadata: buildEngineeringMetadata({
        formula: "V_target = V_source",
        variables: { V_source: input.volume, V_target: input.volume },
        units: { V_source: sourceUnit, V_target: targetUnit },
        source: "Volume Conversion Engine",
        engineeringNotes: "No conversion required — source and target share the same volume basis.",
        evidenceReference: "gas-volume-conversion-identity",
        config,
      }),
    };
  }

  const actualPressureKPa = input.actualPressureKPa ?? config.referencePressureKPa;
  const actualTemperatureC = input.actualTemperatureC ?? config.referenceTemperatureC;
  const { actualZ, baseZ } = resolveCompressibility(config, input.actualCompressibility);

  const sourceTempC = resolveReferenceTemperatureC(input.sourceMeasurementType, config);
  const targetTempC = resolveReferenceTemperatureC(input.targetMeasurementType, config);

  const sourcePressureKPa =
    input.sourceMeasurementType === "actual-volume"
      ? actualPressureKPa
      : config.referencePressureKPa;
  const targetPressureKPa =
    input.targetMeasurementType === "actual-volume"
      ? actualPressureKPa
      : config.referencePressureKPa;

  const sourceTempK = celsiusToKelvin(sourceTempC);
  const targetTempK = celsiusToKelvin(targetTempC);
  const actualTempK = celsiusToKelvin(actualTemperatureC);

  let convertedVolume: number;
  let formula: string;
  const variables: Record<string, number> = {
    V_source: input.volume,
    P_source_kPa: sourcePressureKPa,
    P_target_kPa: targetPressureKPa,
    T_source_K: sourceTempK,
    T_target_K: targetTempK,
    Z_actual: actualZ,
    Z_base: baseZ,
  };

  if (input.sourceMeasurementType === "actual-volume") {
    formula =
      "V_target = V_actual × (P_actual / P_ref) × (T_ref / T_actual) × (Z_ref / Z_actual)";
    convertedVolume =
      input.volume *
      (sourcePressureKPa / targetPressureKPa) *
      (targetTempK / actualTempK) *
      (baseZ / actualZ);
  } else {
    formula = "V_target = V_source × (P_source / P_target) × (T_target / T_source)";
    convertedVolume =
      input.volume *
      (sourcePressureKPa / targetPressureKPa) *
      (targetTempK / sourceTempK);
  }

  variables.V_target = convertedVolume;

  return {
    convertedVolume,
    sourceUnit,
    targetUnit,
    formula,
    variables,
    metadata: buildEngineeringMetadata({
      formula,
      variables,
      units: {
        V_source: sourceUnit,
        V_target: targetUnit,
        P: "kPa",
        T: "K",
      },
      source: `${config.converterModel ?? "Volume Converter"} (${config.compressibilityMethod})`,
      confidence: config.compressibilityMethod === "AGA8-G2" ? "high" : "medium",
      engineeringNotes:
        "Volume correction uses configurable base pressure and temperature from GasMeasurementConfig.",
      evidenceReference: "gas-volume-conversion-engine",
      config,
    }),
  };
}

/** Convenience: actual m³ → Sm³ @ configured base conditions. */
export function actualToBaseVolume(
  actualVolumeM3: number,
  config: GasMeasurementConfig,
  lineConditions?: Pick<VolumeConversionInput, "actualPressureKPa" | "actualTemperatureC" | "actualCompressibility">
): VolumeConversionResult {
  return convertGasVolume(
    {
      volume: actualVolumeM3,
      sourceMeasurementType: "actual-volume",
      targetMeasurementType: "base-volume",
      ...lineConditions,
    },
    config
  );
}

/** Convenience: Sm³ → Nm³ using configurable normal reference temperature. */
export function baseToNormalVolume(
  baseVolumeSm3: number,
  config: GasMeasurementConfig
): VolumeConversionResult {
  return convertGasVolume(
    {
      volume: baseVolumeSm3,
      sourceMeasurementType: "base-volume",
      targetMeasurementType: "normal-volume",
    },
    config
  );
}

export const volumeConversionEngine = {
  convert: convertGasVolume,
  actualToBase: actualToBaseVolume,
  baseToNormal: baseToNormalVolume,
};
