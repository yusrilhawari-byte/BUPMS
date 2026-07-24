/**
 * Runs all steam discipline capabilities.
 */

import { runFlashTankPerformanceCapability } from "./capabilities/flash-tank-performance";
import { runSteamDemandCapability } from "./capabilities/steam-demand";
import { runSteamDistributionCapability } from "./capabilities/steam-distribution";
import { runSteamHeaderCapability } from "./capabilities/steam-header";
import { runSteamPressureCapability } from "./capabilities/steam-pressure";
import { runSteamProductionCapability } from "./capabilities/steam-production";
import { runSteamQualityCapability } from "./capabilities/steam-quality";
import { runSteamTemperatureCapability } from "./capabilities/steam-temperature";

export type RawSteamCapabilityResults = {
  steamProduction: ReturnType<typeof runSteamProductionCapability>;
  steamPressure: ReturnType<typeof runSteamPressureCapability>;
  steamTemperature: ReturnType<typeof runSteamTemperatureCapability>;
  steamQuality: ReturnType<typeof runSteamQualityCapability>;
  steamHeader: ReturnType<typeof runSteamHeaderCapability>;
  steamDistribution: ReturnType<typeof runSteamDistributionCapability>;
  steamDemand: ReturnType<typeof runSteamDemandCapability>;
  flashTankPerformance: ReturnType<typeof runFlashTankPerformanceCapability>;
};

export function runAllSteamCapabilities(): RawSteamCapabilityResults {
  return {
    steamProduction: runSteamProductionCapability(),
    steamPressure: runSteamPressureCapability(),
    steamTemperature: runSteamTemperatureCapability(),
    steamQuality: runSteamQualityCapability(),
    steamHeader: runSteamHeaderCapability(),
    steamDistribution: runSteamDistributionCapability(),
    steamDemand: runSteamDemandCapability(),
    flashTankPerformance: runFlashTankPerformanceCapability(),
  };
}
