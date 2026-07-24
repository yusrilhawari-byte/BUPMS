import { generateId } from "@/lib/core/utils/id";
import { calculateFuelConsumption } from "@/features/engineering-gas-measurement/engines/FuelConsumptionEngine";
import {
  baseToNormalVolume,
  actualToBaseVolume,
} from "@/features/engineering-gas-measurement/engines/VolumeConversionEngine";
import type {
  GasEvidenceChain,
  GasEvidenceChainStep,
} from "@/features/engineering-gas-measurement/types/engineering-metadata.types";
import type {
  GasMeasurementConfig,
  GasMeasurementPipelineInput,
  GasMeasurementPipelineResult,
  FuelConsumptionInput,
} from "@/features/engineering-gas-measurement/types/gas-measurement.types";

function heatingValueToMJPerSm3(config: GasMeasurementConfig): number {
  switch (config.heatingValueUnit) {
    case "kJ/Sm3":
      return config.heatingValue / 1000;
    case "kJ/Nm3":
      return config.heatingValue / 1000;
    case "MMBTU/scf":
      return config.heatingValue * 10.764 * 1.055056;
    default:
      return config.heatingValue;
  }
}

export function buildGasEvidenceChain(
  config: GasMeasurementConfig,
  pipeline: Omit<GasMeasurementPipelineResult, "evidenceChainId">,
  rawMeterReading?: number,
  fuelInput?: FuelConsumptionInput
): GasEvidenceChain {
  const steps: GasEvidenceChainStep[] = [];
  let order = 0;

  const push = (step: Omit<GasEvidenceChainStep, "chainOrder">) => {
    order += 1;
    steps.push({ ...step, chainOrder: order });
  };

  if (rawMeterReading !== undefined) {
    push({
      id: "raw-meter",
      label: "Raw Meter Reading",
      value: String(rawMeterReading),
      unit: "counts / pulse",
      source: config.meterModel ?? "Gas Meter",
    });
  }

  if (fuelInput?.primaryVolume !== undefined) {
    push({
      id: "primary-volume",
      label: "Primary Volume (Vm)",
      value: String(fuelInput.primaryVolume),
      unit: "m³",
      source: config.meterModel ?? "Dresser G650",
      formula: "Vm = actual uncorrected volume at line conditions",
    });
  } else if (config.measurementType === "actual-volume") {
    push({
      id: "primary-volume",
      label: "Primary Volume (Vm)",
      value: String(pipeline.fuelConsumption.gasUsage),
      unit: "m³",
      source: config.meterModel ?? "Dresser G650",
      formula: "Vm = actual uncorrected volume at line conditions",
    });
  }

  if (fuelInput?.currentTotalizer !== undefined) {
    push({
      id: "base-volume",
      label: "Base Volume (Vb)",
      value: String(fuelInput.currentTotalizer),
      unit: config.engineeringUnit,
      source: config.converterModel ?? "miniELCOR",
      formula: "Cumulative base totalizer @ configured P/T/Z (AGA8-G2)",
    });
  } else {
    push({
      id: "base-volume",
      label: "Base Volume (Vb)",
      value: String(pipeline.fuelConsumption.gasUsage),
      unit: config.engineeringUnit,
      source: config.converterModel ?? "miniELCOR",
      formula: pipeline.fuelConsumption.formula,
    });
  }

  push({
    id: "gas-usage",
    label: "Gas Usage",
    value: String(pipeline.fuelConsumption.gasUsage),
    unit: config.engineeringUnit,
    source: "Fuel Consumption Engine",
    formula: "GasUsage = CurrentTotalizer − PreviousTotalizer",
  });

  push({
    id: "average-flow",
    label: "Average Flow",
    value: String(pipeline.fuelConsumption.averageFlow),
    unit: pipeline.fuelConsumption.flowUnit,
    source: "Fuel Consumption Engine",
    formula: "AverageFlow = GasUsage / IntervalHours",
  });

  if (pipeline.equivalentNm3PerHour !== undefined) {
    push({
      id: "equivalent-nm3h",
      label: "Equivalent Nm³/h",
      value: String(pipeline.equivalentNm3PerHour),
      unit: "Nm³/h",
      source: "Volume Conversion Engine",
      formula: pipeline.normalVolume?.formula,
    });
  }

  if (pipeline.fuelEnergyMMBTU !== undefined) {
    push({
      id: "fuel-energy-mmbtu",
      label: "Fuel Energy",
      value: String(Number(pipeline.fuelEnergyMMBTU.toFixed(4))),
      unit: "MMBTU",
      source: "Gas Measurement Pipeline",
      formula: "Energy = Vb × HHV",
    });
  }

  if (pipeline.specificFuelConsumption !== undefined) {
    push({
      id: "specific-fuel-consumption",
      label: "Specific Fuel Consumption",
      value: String(pipeline.specificFuelConsumption),
      unit: `${config.engineeringUnit}/t`,
      source: "Gas Measurement Pipeline",
      formula: "SFC = GasUsage / SteamProduction",
    });
  }

  if (pipeline.boilerEfficiencyPercent !== undefined) {
    push({
      id: "boiler-efficiency",
      label: "Boiler Efficiency",
      value: String(Number(pipeline.boilerEfficiencyPercent.toFixed(2))),
      unit: "%",
      source: "Engineering Pipeline",
      formula: "Linked KPI — traceable to fuel energy and steam output",
    });
  }

  return {
    id: generateId("gas-evidence-chain"),
    plantId: config.plantId,
    meterReference: `${config.meterModel ?? "Gas Meter"} / ${config.converterModel ?? "Converter"}`,
    steps,
    traceabilitySummary:
      "Complete traceability from raw meter totalizer through base volume correction to engineering KPIs.",
  };
}

/** End-to-end gas measurement pipeline for logsheet and execution integration. */
export function runGasMeasurementPipeline(
  input: GasMeasurementPipelineInput
): GasMeasurementPipelineResult & { evidenceChain: GasEvidenceChain } {
  const { config, fuelInput, steamProductionTonPerH, boilerEfficiencyPercent } = input;

  const fuelConsumption = calculateFuelConsumption(fuelInput, config);

  let baseVolume;
  let normalVolume;
  let equivalentNm3PerHour: number | undefined;

  if (fuelConsumption.validation.isValid) {
    if (config.measurementType === "actual-volume" && fuelInput.primaryVolume !== undefined) {
      baseVolume = actualToBaseVolume(fuelInput.primaryVolume, config);
    }

    const baseSm3 =
      config.measurementType === "base-volume"
        ? fuelConsumption.averageFlow
        : baseVolume?.convertedVolume ?? fuelConsumption.averageFlow;

    normalVolume = baseToNormalVolume(baseSm3, config);
    equivalentNm3PerHour = normalVolume.convertedVolume;
  }

  const mjPerSm3 = heatingValueToMJPerSm3(config);
  const fuelEnergyMJ = fuelConsumption.validation.isValid
    ? fuelConsumption.gasUsage * mjPerSm3
    : undefined;
  const fuelEnergyMMBTU =
    fuelEnergyMJ !== undefined ? fuelEnergyMJ / 1055.056 : undefined;

  const specificFuelConsumption =
    fuelConsumption.validation.isValid &&
    steamProductionTonPerH !== undefined &&
    steamProductionTonPerH > 0
      ? fuelConsumption.gasUsage / steamProductionTonPerH
      : undefined;

  const partial: Omit<GasMeasurementPipelineResult, "evidenceChainId"> = {
    fuelConsumption,
    baseVolume,
    normalVolume,
    equivalentNm3PerHour,
    fuelEnergyMJ,
    fuelEnergyMMBTU,
    specificFuelConsumption,
    boilerEfficiencyPercent,
  };

  const evidenceChain = buildGasEvidenceChain(
    config,
    partial,
    fuelInput.rawMeterReading,
    fuelInput
  );

  return {
    ...partial,
    evidenceChainId: evidenceChain.id,
    evidenceChain,
  };
}
