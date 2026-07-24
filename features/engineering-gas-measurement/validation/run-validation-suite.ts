/**
 * Gas measurement engine validation suite.
 * Run: npm test
 */
import { PLANT_A_GAS_MEASUREMENT_CONFIG } from "@/features/engineering-gas-measurement/config/gas-measurement-config";
import { calculateFuelConsumption } from "@/features/engineering-gas-measurement/engines/FuelConsumptionEngine";
import {
  baseToNormalVolume,
  convertGasVolume,
} from "@/features/engineering-gas-measurement/engines/VolumeConversionEngine";
import { runGasMeasurementPipeline } from "@/features/engineering-gas-measurement/evidence/gas-evidence-chain";
import {
  getValidationSummary,
  validateGasMeasurementFormula,
} from "@/features/engineering-capabilities/gas-measurement/validation";

type SuiteCase = {
  id: string;
  description: string;
  run: () => boolean;
};

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

const ENGINE_CASES: SuiteCase[] = [
  {
    id: "fuel-consumption-standard",
    description: "GasUsage = CurrentTotalizer − PreviousTotalizer",
    run: () => {
      const result = calculateFuelConsumption(
        { currentTotalizer: 128450, previousTotalizer: 128038, intervalHours: 2 },
        PLANT_A_GAS_MEASUREMENT_CONFIG
      );
      assert(result.validation.isValid, "Expected valid consumption");
      assert(result.gasUsage === 412, `Expected 412 Sm³, got ${result.gasUsage}`);
      assert(result.averageFlow === 206, `Expected 206 Sm³/h, got ${result.averageFlow}`);
      return true;
    },
  },
  {
    id: "fuel-consumption-negative",
    description: "Negative consumption yields engineering warning, not crash",
    run: () => {
      const result = calculateFuelConsumption(
        { currentTotalizer: 100, previousTotalizer: 200, intervalHours: 2 },
        PLANT_A_GAS_MEASUREMENT_CONFIG
      );
      assert(!result.validation.isValid, "Expected invalid result");
      assert(result.validation.warnings.length > 0, "Expected warnings");
      assert(result.gasUsage === -100, "Should still compute delta for diagnostics");
      return true;
    },
  },
  {
    id: "fuel-consumption-zero-interval",
    description: "Interval = 0 yields warning, not crash",
    run: () => {
      const result = calculateFuelConsumption(
        { currentTotalizer: 500, previousTotalizer: 400, intervalHours: 0 },
        PLANT_A_GAS_MEASUREMENT_CONFIG
      );
      assert(!result.validation.isValid, "Expected invalid result");
      assert(
        result.validation.warnings.some((w) => w.toLowerCase().includes("interval")),
        "Expected interval warning"
      );
      return true;
    },
  },
  {
    id: "fuel-consumption-missing-previous",
    description: "Missing previous reading yields warning, not crash",
    run: () => {
      const result = calculateFuelConsumption(
        { currentTotalizer: 500, previousTotalizer: null, intervalHours: 2 },
        PLANT_A_GAS_MEASUREMENT_CONFIG
      );
      assert(!result.validation.isValid, "Expected invalid result");
      assert(
        result.validation.warnings.some((w) => w.toLowerCase().includes("previous")),
        "Expected previous reading warning"
      );
      return true;
    },
  },
  {
    id: "volume-conversion-base-to-normal",
    description: "Sm³ → Nm³ uses configurable normal reference temperature",
    run: () => {
      const result = baseToNormalVolume(206, PLANT_A_GAS_MEASUREMENT_CONFIG);
      assert(result.convertedVolume > 0, "Expected positive converted volume");
      assert(result.targetUnit === "Nm³", "Expected Nm³ target unit");
      assert(Boolean(result.metadata.formula), "Expected formula metadata");
      return true;
    },
  },
  {
    id: "volume-conversion-config-driven",
    description: "Conversion reads base pressure/temperature from config (no hardcoded plant constants in formula path)",
    run: () => {
      const config20C = {
        ...PLANT_A_GAS_MEASUREMENT_CONFIG,
        referenceTemperatureC: 20,
        normalReferenceTemperatureC: 0,
      };
      const at15 = baseToNormalVolume(1000, PLANT_A_GAS_MEASUREMENT_CONFIG);
      const at20 = baseToNormalVolume(1000, config20C);
      assert(at15.convertedVolume !== at20.convertedVolume, "Different base temps should yield different Nm³");
      return true;
    },
  },
  {
    id: "pipeline-evidence-chain",
    description: "Full pipeline produces complete evidence chain with traceability steps",
    run: () => {
      const pipeline = runGasMeasurementPipeline({
        config: PLANT_A_GAS_MEASUREMENT_CONFIG,
        fuelInput: {
          currentTotalizer: 128450,
          previousTotalizer: 128038,
          intervalHours: 2,
          rawMeterReading: 9845120,
        },
        steamProductionTonPerH: 42.8,
        boilerEfficiencyPercent: 91.5,
      });
      assert(pipeline.evidenceChain.steps.length >= 7, "Expected full evidence chain");
      assert(Boolean(pipeline.evidenceChainId), "Expected evidence chain ID");
      assert(pipeline.equivalentNm3PerHour !== undefined, "Expected equivalent Nm³/h");
      assert(
        pipeline.evidenceChain.steps.some((s) => s.id === "boiler-efficiency"),
        "Expected boiler efficiency in evidence chain"
      );
      return true;
    },
  },
  {
    id: "metadata-complete",
    description: "Calculated parameters include formula, variables, units, source, confidence, notes, evidence reference",
    run: () => {
      const result = calculateFuelConsumption(
        { currentTotalizer: 1000, previousTotalizer: 900, intervalHours: 1 },
        PLANT_A_GAS_MEASUREMENT_CONFIG
      );
      const meta = result.metadata;
      assert(Boolean(meta.formula), "Missing formula");
      assert(Object.keys(meta.variables).length > 0, "Missing variables");
      assert(Object.keys(meta.units).length > 0, "Missing units");
      assert(Boolean(meta.source), "Missing source");
      assert(Boolean(meta.confidence), "Missing confidence");
      assert(Boolean(meta.engineeringNotes), "Missing engineering notes");
      assert(Boolean(meta.evidenceReference), "Missing evidence reference");
      return true;
    },
  },
];

export function runGasEngineValidationSuite() {
  const engineResults = ENGINE_CASES.map((testCase) => {
    try {
      testCase.run();
      return { id: testCase.id, description: testCase.description, result: "PASS" as const };
    } catch (error) {
      return {
        id: testCase.id,
        description: testCase.description,
        result: "FAIL" as const,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  });

  const capabilityCases = validateGasMeasurementFormula();
  const capabilitySummary = getValidationSummary();

  return {
    engine: {
      total: engineResults.length,
      pass: engineResults.filter((r) => r.result === "PASS").length,
      fail: engineResults.filter((r) => r.result === "FAIL").length,
      cases: engineResults,
    },
    capability: capabilitySummary,
    capabilityCases,
  };
}

function main() {
  const report = runGasEngineValidationSuite();
  const failed = report.engine.fail + report.capability.fail;

  console.log("Gas Measurement Engine Validation");
  console.log("=================================");
  for (const testCase of report.engine.cases) {
    const status = testCase.result === "PASS" ? "✓" : "✗";
    console.log(`${status} ${testCase.id}: ${testCase.description}`);
    if (testCase.result === "FAIL" && "error" in testCase) {
      console.log(`  → ${testCase.error}`);
    }
  }
  console.log("");
  console.log(
    `Engine: ${report.engine.pass}/${report.engine.total} passed | Capability: ${report.capability.pass}/${report.capability.total} passed`
  );

  if (failed > 0) {
    process.exitCode = 1;
  }
}

const isDirectRun =
  typeof process !== "undefined" &&
  process.argv[1]?.includes("run-validation-suite");

if (isDirectRun) {
  main();
}
