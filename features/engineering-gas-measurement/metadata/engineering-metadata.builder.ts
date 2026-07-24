import type { EngineeringCalculationMetadata } from "@/features/engineering-gas-measurement/types/engineering-metadata.types";
import type { GasMeasurementConfig } from "@/features/engineering-gas-measurement/types/gas-measurement.types";

type BuildMetadataInput = {
  formula: string;
  variables: Record<string, number | string | null>;
  units: Record<string, string>;
  source: string;
  confidence?: EngineeringCalculationMetadata["confidence"];
  engineeringNotes: string;
  evidenceReference: string;
  config?: GasMeasurementConfig;
};

export function buildEngineeringMetadata(
  input: BuildMetadataInput
): EngineeringCalculationMetadata {
  const notes = input.config
    ? [
        input.engineeringNotes,
        `Meter: ${input.config.meterModel ?? "—"} | Converter: ${input.config.converterModel ?? "—"}.`,
        `Base: ${input.config.referencePressureKPa} kPa @ ${input.config.referenceTemperatureC}°C (${input.config.conversionStandard ?? input.config.compressibilityMethod}).`,
      ].join(" ")
    : input.engineeringNotes;

  return {
    formula: input.formula,
    variables: input.variables,
    units: input.units,
    source: input.source,
    confidence: input.confidence ?? "high",
    engineeringNotes: notes,
    evidenceReference: input.evidenceReference,
  };
}
