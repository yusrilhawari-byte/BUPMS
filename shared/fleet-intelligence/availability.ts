/**
 * Fleet availability aggregation.
 */

import { SITUATION_AVAILABILITY_SCORES } from "./registry";
import type { FleetAvailabilitySummary } from "./types";
import type { NormalizedBoilerSnapshot } from "./collector";
import { countByOperatingStatus } from "./collector";

export function aggregateFleetAvailability(
  boilers: NormalizedBoilerSnapshot[]
): FleetAvailabilitySummary {
  const operatingBoilers = countByOperatingStatus(boilers, "operating");
  const standbyBoilers = countByOperatingStatus(boilers, "standby");
  const maintenanceBoilers = countByOperatingStatus(boilers, "maintenance");
  const offlineBoilers = countByOperatingStatus(boilers, "offline");

  const availabilityScores = boilers.map((b) => {
    const situation = b.entry.situationAwareness.overallSituation;
    return SITUATION_AVAILABILITY_SCORES[situation] ?? 70;
  });

  const fleetAvailability =
    availabilityScores.length > 0
      ? Math.round(
          availabilityScores.reduce((s, v) => s + v, 0) /
            availabilityScores.length
        )
      : 0;

  return {
    fleetAvailability,
    operatingBoilers,
    standbyBoilers,
    maintenanceBoilers,
    offlineBoilers,
  };
}
