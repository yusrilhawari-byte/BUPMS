/**
 * Fleet capacity aggregation — consumes existing production values only.
 */

import { DEFAULT_CAPACITY_UNIT } from "./registry";
import type { FleetCapacitySummary } from "./types";
import type { NormalizedBoilerSnapshot } from "./collector";

export function aggregateFleetCapacity(
  boilers: NormalizedBoilerSnapshot[],
  fleetSteamDemand: number | null
): FleetCapacitySummary {
  const unit = boilers[0]?.production.unit ?? DEFAULT_CAPACITY_UNIT;

  let fleetCapacity = 0;
  let currentSteamProduction = 0;
  let operatingCapacity = 0;

  for (const boiler of boilers) {
    const cap = boiler.production.productionCapacity ?? 0;
    const prod = boiler.production.currentSteamProduction ?? 0;

    fleetCapacity += cap;
    currentSteamProduction += prod;

    if (boiler.production.operationalStatus === "operating") {
      operatingCapacity += cap;
    }
  }

  const availableCapacity = Math.round(Math.max(0, fleetCapacity - currentSteamProduction) * 10) / 10;
  const reserveCapacity = Math.round(Math.max(0, operatingCapacity - currentSteamProduction) * 10) / 10;

  const demandSum = boilers.reduce(
    (s, b) => s + (b.production.steamDemand ?? 0),
    0
  );
  const demand =
    fleetSteamDemand ?? (demandSum > 0 ? demandSum : null);

  const steamDemandCoverage =
    demand && demand > 0
      ? Math.round((currentSteamProduction / demand) * 100)
      : null;

  return {
    fleetCapacity,
    availableCapacity,
    reserveCapacity,
    operatingCapacity,
    productionCapacity: fleetCapacity,
    currentSteamProduction,
    steamDemandCoverage,
    unit,
  };
}

export function getCapacityUtilization(capacity: FleetCapacitySummary): number {
  if (capacity.fleetCapacity <= 0) return 0;
  return Math.round(
    (capacity.currentSteamProduction / capacity.fleetCapacity) * 100
  );
}
