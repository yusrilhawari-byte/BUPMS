import { resolveGasMeasurementConfig } from "@/features/engineering-gas-measurement/config/gas-measurement-config";
import { runGasMeasurementPipeline } from "@/features/engineering-gas-measurement/evidence/gas-evidence-chain";

const GAS_TOTALIZER_STATE_KEY = "bupms-gas-totalizer-state-v1";

type GasTotalizerState = {
  equipmentId: string;
  previousTotalizer: number;
  updatedAt: string;
};

export function getPreviousGasTotalizer(equipmentId: string): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(GAS_TOTALIZER_STATE_KEY);
    if (!raw) return null;
    const state = JSON.parse(raw) as GasTotalizerState;
    return state.equipmentId === equipmentId ? state.previousTotalizer : null;
  } catch {
    return null;
  }
}

export function saveGasTotalizerReading(equipmentId: string, currentTotalizer: number): void {
  if (typeof window === "undefined") return;
  const state: GasTotalizerState = {
    equipmentId,
    previousTotalizer: currentTotalizer,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(GAS_TOTALIZER_STATE_KEY, JSON.stringify(state));
}

export type LogsheetGasCalculatedValue = {
  variableCode: string;
  variableName: string;
  value: number;
  unit: string;
  formula: string;
  validationWarnings: string[];
};

export type LogsheetGasCalculationResult = {
  calculatedValues: LogsheetGasCalculatedValue[];
  evidenceChainId: string;
  validationWarnings: string[];
};

/** Computes derived gas KPIs when operator submits base totalizer (Vb). */
export function calculateLogsheetGasValues(input: {
  plantId: string;
  equipmentId: string;
  currentTotalizer: number;
  intervalHours: number;
  steamProductionTonPerH?: number;
  timestamp?: string;
}): LogsheetGasCalculationResult {
  const config = resolveGasMeasurementConfig(input.plantId, {
    timeIntervalHours: input.intervalHours,
  });
  const previousTotalizer = getPreviousGasTotalizer(input.equipmentId);

  const pipeline = runGasMeasurementPipeline({
    config,
    fuelInput: {
      currentTotalizer: input.currentTotalizer,
      previousTotalizer,
      intervalHours: input.intervalHours,
      timestamp: input.timestamp,
    },
    steamProductionTonPerH: input.steamProductionTonPerH,
  });

  const warnings = pipeline.fuelConsumption.validation.warnings;
  const calculatedValues: LogsheetGasCalculatedValue[] = [];

  if (pipeline.fuelConsumption.validation.isValid) {
    calculatedValues.push(
      {
        variableCode: "BLR.CALC.GAS.USAGE",
        variableName: "Gas Usage",
        value: pipeline.fuelConsumption.gasUsage,
        unit: "Sm3",
        formula: "GasUsage = CurrentTotalizer − PreviousTotalizer",
        validationWarnings: warnings,
      },
      {
        variableCode: "BLR.CALC.GAS.FLOW.SM3",
        variableName: "Average Sm³/h",
        value: pipeline.fuelConsumption.averageFlow,
        unit: "Sm3/h",
        formula: "AverageFlow = GasUsage / IntervalHours",
        validationWarnings: warnings,
      }
    );

    if (pipeline.equivalentNm3PerHour !== undefined) {
      calculatedValues.push({
        variableCode: "BLR.CALC.GAS.FLOW.NM3",
        variableName: "Equivalent Nm³/h",
        value: pipeline.equivalentNm3PerHour,
        unit: "Nm3/h",
        formula: pipeline.normalVolume?.formula ?? "Base → Normal volume conversion",
        validationWarnings: warnings,
      });
    }

    if (pipeline.fuelEnergyMMBTU !== undefined) {
      calculatedValues.push({
        variableCode: "BLR.CALC.FUEL.ENERGY",
        variableName: "Fuel Energy",
        value: pipeline.fuelEnergyMMBTU,
        unit: "MMBTU",
        formula: "Energy = Vb × HHV",
        validationWarnings: warnings,
      });
    }

    if (pipeline.specificFuelConsumption !== undefined) {
      calculatedValues.push({
        variableCode: "BLR.CALC.SFC",
        variableName: "Specific Fuel Consumption",
        value: pipeline.specificFuelConsumption,
        unit: "Sm3/t",
        formula: "SFC = GasUsage / SteamProduction",
        validationWarnings: warnings,
      });
    }

    saveGasTotalizerReading(input.equipmentId, input.currentTotalizer);
  }

  return {
    calculatedValues,
    evidenceChainId: pipeline.evidenceChainId,
    validationWarnings: warnings,
  };
}

export const GAS_TOTALIZER_VARIABLE_CODE = "GAS.METER.TOTALIZER.VB";

export function isGasTotalizerSubmission(variableCode: string): boolean {
  return variableCode === GAS_TOTALIZER_VARIABLE_CODE;
}
