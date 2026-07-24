/**
 * Fleet risk aggregation — consumes Risk Radar outputs only.
 */

import type { FleetRiskSummary } from "./types";
import type { NormalizedBoilerSnapshot } from "./collector";

const RISK_LEVEL_ORDER = [
  "Minimal",
  "Low",
  "Moderate",
  "High",
  "Very High",
  "Critical",
];

export function aggregateFleetRisk(
  boilers: NormalizedBoilerSnapshot[]
): FleetRiskSummary {
  if (boilers.length === 0) {
    return {
      level: "Low",
      highestRiskBoiler: null,
      criticalBoilerCount: 0,
      summary: "No boilers in fleet.",
    };
  }

  const sorted = [...boilers].sort((a, b) => {
    const aIdx = RISK_LEVEL_ORDER.indexOf(a.entry.riskRadar.riskLevel);
    const bIdx = RISK_LEVEL_ORDER.indexOf(b.entry.riskRadar.riskLevel);
    return bIdx - aIdx;
  });

  const highest = sorted[0];
  const criticalBoilerCount = boilers.filter(
    (b) =>
      b.entry.riskRadar.riskLevel === "Critical" ||
      b.entry.riskRadar.riskLevel === "Very High"
  ).length;

  return {
    level: highest.entry.riskRadar.riskLevel,
    highestRiskBoiler: highest.entry.boilerName,
    criticalBoilerCount,
    summary: `Fleet risk level ${highest.entry.riskRadar.riskLevel}. Highest risk: ${highest.entry.boilerName} — ${highest.entry.riskRadar.highestRisk?.title ?? "monitoring required"}.`,
  };
}

export function findHighestRiskBoiler(
  boilers: NormalizedBoilerSnapshot[]
): NormalizedBoilerSnapshot | null {
  if (boilers.length === 0) return null;
  const order = RISK_LEVEL_ORDER;
  return [...boilers].sort(
    (a, b) =>
      order.indexOf(b.entry.riskRadar.riskLevel) -
      order.indexOf(a.entry.riskRadar.riskLevel)
  )[0];
}
