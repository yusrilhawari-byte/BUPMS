/**
 * Fleet efficiency aggregation.
 */

import type { FleetEfficiencySummary } from "./types";
import type { NormalizedBoilerSnapshot } from "./collector";
import {
  findHighestEfficiencyBoiler,
} from "./health";

export function aggregateFleetEfficiency(
  boilers: NormalizedBoilerSnapshot[]
): FleetEfficiencySummary {
  if (boilers.length === 0) {
    return {
      fleetEfficiency: 0,
      highestEfficiencyBoiler: null,
      lowestEfficiencyBoiler: null,
    };
  }

  const scores = boilers.map((b) => b.efficiencyScore);
  const fleetEfficiency = Math.round(
    scores.reduce((s, v) => s + v, 0) / scores.length
  );

  const highest = findHighestEfficiencyBoiler(boilers);
  const lowest = [...boilers].sort(
    (a, b) => a.efficiencyScore - b.efficiencyScore
  )[0];

  return {
    fleetEfficiency,
    highestEfficiencyBoiler: highest?.entry.boilerName ?? null,
    lowestEfficiencyBoiler: lowest.entry.boilerName,
  };
}
