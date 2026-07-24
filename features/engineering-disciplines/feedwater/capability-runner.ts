/**
 * Runs all feedwater discipline capabilities.
 */

import { runCondensateReturnCapability } from "./capabilities/condensate-return";
import { runDeaeratorPerformanceCapability } from "./capabilities/deaerator-performance";
import { runEconomizerPerformanceCapability } from "./capabilities/economizer-performance";
import { runFeedwaterPerformanceCapability } from "./capabilities/feedwater-performance";
import { runFeedwaterPressureCapability } from "./capabilities/feedwater-pressure";
import { runFeedwaterPumpCapability } from "./capabilities/feedwater-pump";
import { runFeedwaterTemperatureCapability } from "./capabilities/feedwater-temperature";
import { runMakeupWaterRatioCapability } from "./capabilities/makeup-water-ratio";

export type RawFeedwaterCapabilityResults = {
  feedwaterPerformance: ReturnType<typeof runFeedwaterPerformanceCapability>;
  feedwaterPump: ReturnType<typeof runFeedwaterPumpCapability>;
  deaeratorPerformance: ReturnType<typeof runDeaeratorPerformanceCapability>;
  economizerPerformance: ReturnType<typeof runEconomizerPerformanceCapability>;
  feedwaterTemperature: ReturnType<typeof runFeedwaterTemperatureCapability>;
  feedwaterPressure: ReturnType<typeof runFeedwaterPressureCapability>;
  condensateReturn: ReturnType<typeof runCondensateReturnCapability>;
  makeupWaterRatio: ReturnType<typeof runMakeupWaterRatioCapability>;
};

export function runAllFeedwaterCapabilities(): RawFeedwaterCapabilityResults {
  return {
    feedwaterPerformance: runFeedwaterPerformanceCapability(),
    feedwaterPump: runFeedwaterPumpCapability(),
    deaeratorPerformance: runDeaeratorPerformanceCapability(),
    economizerPerformance: runEconomizerPerformanceCapability(),
    feedwaterTemperature: runFeedwaterTemperatureCapability(),
    feedwaterPressure: runFeedwaterPressureCapability(),
    condensateReturn: runCondensateReturnCapability(),
    makeupWaterRatio: runMakeupWaterRatioCapability(),
  };
}
