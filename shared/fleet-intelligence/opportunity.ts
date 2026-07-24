/**
 * Fleet opportunity aggregation — consumes Opportunity outputs only.
 */

import { OPPORTUNITY_STATUS_SCORES } from "./registry";
import type { FleetOpportunitySummary } from "./types";
import type { NormalizedBoilerSnapshot } from "./collector";

export function aggregateFleetOpportunity(
  boilers: NormalizedBoilerSnapshot[]
): FleetOpportunitySummary {
  if (boilers.length === 0) {
    return {
      level: "NONE",
      highestOpportunityBoiler: null,
      totalOpportunities: 0,
      summary: "No opportunities identified.",
    };
  }

  const totalOpportunities = boilers.reduce(
    (s, b) => s + b.entry.engineeringOpportunity.opportunityQueue.length,
    0
  );

  const sorted = [...boilers].sort((a, b) => {
    const aScore =
      OPPORTUNITY_STATUS_SCORES[
        a.entry.engineeringOpportunity.overallOpportunityStatus
      ] ?? 0;
    const bScore =
      OPPORTUNITY_STATUS_SCORES[
        b.entry.engineeringOpportunity.overallOpportunityStatus
      ] ?? 0;
    return bScore - aScore;
  });

  const highest = sorted[0];
  const level = highest.entry.engineeringOpportunity.overallOpportunityStatus;

  return {
    level,
    highestOpportunityBoiler: highest.entry.boilerName,
    totalOpportunities,
    summary: `Fleet opportunity status ${level}. ${totalOpportunities} optimization opportunities across ${boilers.length} boiler(s). Top: ${highest.entry.engineeringOpportunity.topOpportunity?.title ?? "none"}.`,
  };
}

export function findHighestOpportunityBoiler(
  boilers: NormalizedBoilerSnapshot[]
): NormalizedBoilerSnapshot | null {
  if (boilers.length === 0) return null;
  return [...boilers].sort(
    (a, b) =>
      (OPPORTUNITY_STATUS_SCORES[
        b.entry.engineeringOpportunity.overallOpportunityStatus
      ] ?? 0) -
      (OPPORTUNITY_STATUS_SCORES[
        a.entry.engineeringOpportunity.overallOpportunityStatus
      ] ?? 0)
  )[0];
}
