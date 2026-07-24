/**
 * Runs all water treatment discipline capabilities.
 */

import { runBlowdownOptimizationCapability } from "./capabilities/blowdown-optimization";
import { runChemicalDosingCapability } from "./capabilities/chemical-dosing";
import { runConductivityManagementCapability } from "./capabilities/conductivity-management";
import { runCyclesOfConcentrationCapability } from "./capabilities/cycles-of-concentration";
import { runDeaeratorWaterQualityCapability } from "./capabilities/deaerator-water-quality";
import { runOverallWaterTreatmentCapability } from "./capabilities/overall-water-treatment";
import { runPhManagementCapability } from "./capabilities/ph-management";
import { runResinHealthCapability } from "./capabilities/resin-health";
import { runSoftenerPerformanceCapability } from "./capabilities/softener-performance";
import { runWaterHardnessCapability } from "./capabilities/water-hardness";

export type RawWaterTreatmentCapabilityResults = {
  softenerPerformance: ReturnType<typeof runSoftenerPerformanceCapability>;
  resinHealth: ReturnType<typeof runResinHealthCapability>;
  waterHardness: ReturnType<typeof runWaterHardnessCapability>;
  conductivityManagement: ReturnType<typeof runConductivityManagementCapability>;
  phManagement: ReturnType<typeof runPhManagementCapability>;
  chemicalDosing: ReturnType<typeof runChemicalDosingCapability>;
  blowdownOptimization: ReturnType<typeof runBlowdownOptimizationCapability>;
  cyclesOfConcentration: ReturnType<typeof runCyclesOfConcentrationCapability>;
  deaeratorWaterQuality: ReturnType<typeof runDeaeratorWaterQualityCapability>;
  overallWaterTreatment: ReturnType<typeof runOverallWaterTreatmentCapability>;
};

export function runAllWaterTreatmentCapabilities(): RawWaterTreatmentCapabilityResults {
  return {
    softenerPerformance: runSoftenerPerformanceCapability(),
    resinHealth: runResinHealthCapability(),
    waterHardness: runWaterHardnessCapability(),
    conductivityManagement: runConductivityManagementCapability(),
    phManagement: runPhManagementCapability(),
    chemicalDosing: runChemicalDosingCapability(),
    blowdownOptimization: runBlowdownOptimizationCapability(),
    cyclesOfConcentration: runCyclesOfConcentrationCapability(),
    deaeratorWaterQuality: runDeaeratorWaterQualityCapability(),
    overallWaterTreatment: runOverallWaterTreatmentCapability(),
  };
}
