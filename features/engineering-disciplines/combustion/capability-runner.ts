/**
 * Runs all combustion discipline capabilities.
 */

import { runBoilerEfficiencyCapability } from "./capabilities/boiler-efficiency";
import { runBurnerPerformanceCapability } from "./capabilities/burner-performance";
import { runCarbonDioxideCapability } from "./capabilities/carbon-dioxide";
import { runCarbonMonoxideCapability } from "./capabilities/carbon-monoxide";
import { runCombustionEfficiencyCapability } from "./capabilities/combustion-efficiency";
import { runExcessAirCapability } from "./capabilities/excess-air";
import { runFlueGasLossCapability } from "./capabilities/flue-gas-loss";
import { runOxygenCapability } from "./capabilities/oxygen";
import { runGasMeasurementCapability } from "./capabilities/gas-measurement";
import { runSpecificGasCapability } from "./capabilities/specific-gas";
import { runStackLossCapability } from "./capabilities/stack-loss";

export type RawCombustionCapabilityResults = {
  boilerEfficiency: ReturnType<typeof runBoilerEfficiencyCapability>;
  specificGas: ReturnType<typeof runSpecificGasCapability>;
  gasMeasurement: ReturnType<typeof runGasMeasurementCapability>;
  combustionEfficiency: ReturnType<typeof runCombustionEfficiencyCapability>;
  excessAir: ReturnType<typeof runExcessAirCapability>;
  oxygen: ReturnType<typeof runOxygenCapability>;
  carbonDioxide: ReturnType<typeof runCarbonDioxideCapability>;
  carbonMonoxide: ReturnType<typeof runCarbonMonoxideCapability>;
  flueGasLoss: ReturnType<typeof runFlueGasLossCapability>;
  stackLoss: ReturnType<typeof runStackLossCapability>;
  burnerPerformance: ReturnType<typeof runBurnerPerformanceCapability>;
};

export function runAllCombustionCapabilities(): RawCombustionCapabilityResults {
  return {
    boilerEfficiency: runBoilerEfficiencyCapability(),
    specificGas: runSpecificGasCapability(),
    gasMeasurement: runGasMeasurementCapability(),
    combustionEfficiency: runCombustionEfficiencyCapability(),
    excessAir: runExcessAirCapability(),
    oxygen: runOxygenCapability(),
    carbonDioxide: runCarbonDioxideCapability(),
    carbonMonoxide: runCarbonMonoxideCapability(),
    flueGasLoss: runFlueGasLossCapability(),
    stackLoss: runStackLossCapability(),
    burnerPerformance: runBurnerPerformanceCapability(),
  };
}
