import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";
import { calculationService } from "@/features/engineering-calculation/services/calculation.service";
import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";
import type { EngineeringExecutionResult, ExecutionJournal } from "@/features/engineering-execution/types";
import type { CalculationReport, ExecutionSummary } from "@/features/engineering-execution/types/execution-result";

/** Maps snapshot variable codes to formula input field names. */
const FORMULA_INPUT_BINDINGS: Record<string, Record<string, string>> = {
  "Boiler Efficiency": {
    steamFlowRate: "BLR.STEAM.FLOW",
    steamEnthalpy: "BLR.STEAM.TEMP",
    feedwaterEnthalpy: "BLR.FW.TEMP",
    fuelConsumptionRate: "BLR.FUEL.FLOW",
    fuelCalorificValue: "BLR.FUEL.CV",
  },
  "Stack Loss": {
    stackTemperature: "BLR.STACK.TEMP",
    ambientTemperature: "BLR.AMBIENT.TEMP",
    flueGasFlowRate: "BLR.FLUE.FLOW",
  },
  "Excess Air": {
    oxygenContent: "BLR.O2",
    carbonDioxideContent: "BLR.CO2",
  },
  "Blowdown Percentage": {
    blowdownFlowRate: "BLR.BD.RATE",
    feedwaterFlowRate: "BLR.FW.FLOW",
  },
  "Steam Fuel Ratio": {
    steamFlowRate: "BLR.STEAM.FLOW",
    fuelConsumptionRate: "BLR.FUEL.FLOW",
  },
  "Combustion Efficiency": {
    oxygenContent: "BLR.O2",
    carbonMonoxideContent: "BLR.CO",
    carbonDioxideContent: "BLR.CO2",
  },
  "Boiler Load Percentage": {
    currentSteamFlow: "BLR.STEAM.FLOW",
    maximumContinuousRating: "BLR.MCR",
  },
};

const DEFAULT_NUMERIC_VALUES: Record<string, number> = {
  "BLR.FUEL.CV": 8500,
  "BLR.AMBIENT.TEMP": 25,
  "BLR.FLUE.FLOW": 45000,
  "BLR.MCR": 50,
};

export function buildNumericVariableMap(snapshot: EngineeringSnapshot): Map<string, number> {
  const map = new Map<string, number>();

  for (const value of snapshot.engineeringValues) {
    if (typeof value.observedValue === "number" && Number.isFinite(value.observedValue)) {
      map.set(value.variableCode, value.observedValue);
      map.set(value.variableName, value.observedValue);
    }
  }

  for (const [code, defaultValue] of Object.entries(DEFAULT_NUMERIC_VALUES)) {
    if (!map.has(code)) map.set(code, defaultValue);
  }

  return map;
}

function buildFormulaInput(
  bindings: Record<string, string>,
  variableMap: Map<string, number>
): Record<string, unknown> | null {
  const input: Record<string, unknown> = {};

  for (const [field, code] of Object.entries(bindings)) {
    const value = variableMap.get(code);
    if (value === undefined || !Number.isFinite(value)) return null;
    input[field] = value;
  }

  return input;
}

function observedToCalculationResult(
  variableName: string,
  value: number,
  unit: string,
  timestamp: string
): CalculationResult {
  return {
    formulaName: variableName,
    value,
    unit,
    status: "GOOD",
    rating: "B",
    interpretation: `${variableName} observed at ${value}${unit}`,
    reference: "GENERIC_ENGINEERING",
    timestamp,
  };
}

/** Transforms committed snapshot values into calculation results via registered formulas. */
export function buildCalculationReportFromSnapshot(snapshot: EngineeringSnapshot): CalculationReport {
  const timestamp = snapshot.committedAt ?? snapshot.updatedAt;
  const variableMap = buildNumericVariableMap(snapshot);
  const results: CalculationResult[] = [];
  const executed = new Set<string>();

  for (const formula of calculationService.listFormulas()) {
    const bindings = FORMULA_INPUT_BINDINGS[formula.name];
    if (!bindings) continue;

    const input = buildFormulaInput(bindings, variableMap);
    if (!input) continue;

    const result = calculationService.execute(formula.name, input);
    if (result.success && result.data) {
      results.push(result.data);
      executed.add(formula.name);
    }
  }

  let observedPassThrough = 0;
  for (const value of snapshot.engineeringValues) {
    if (typeof value.observedValue !== "number" || !Number.isFinite(value.observedValue)) {
      continue;
    }
    if (executed.has(value.variableName)) continue;
    if (!calculationService.hasFormula(value.variableName)) continue;

    results.push(
      observedToCalculationResult(
        value.variableName,
        value.observedValue,
        value.unit,
        value.observedAt ?? timestamp
      )
    );
    observedPassThrough += 1;
  }

  return {
    results,
    executedFormulas: executed.size,
    observedPassThrough,
    timestamp,
  };
}

export function buildExecutionSummary(
  result: EngineeringExecutionResult,
  journal: ExecutionJournal
): ExecutionSummary {
  const completed = journal.executedStages.length;
  const failed = journal.stageRuns.filter((s) => s.status === "failed").length;
  const skipped = journal.skippedStages.length;
  const confidences = journal.stageRuns
    .map((s) => s.confidence ?? 0)
    .filter((c) => c > 0);
  const overallConfidence =
    confidences.length > 0
      ? confidences.reduce((a, b) => a + b, 0) / confidences.length
      : 0;

  const headline = result.performanceReport
    ? `${result.performanceReport.healthCategory} — health score ${result.performanceReport.healthScore}`
    : journal.success
      ? "Engineering pipeline executed successfully."
      : "Engineering pipeline completed with issues.";

  return {
    totalStages: journal.stageRuns.length,
    completedStages: completed,
    failedStages: failed,
    skippedStages: skipped,
    overallConfidence,
    headline,
  };
}
