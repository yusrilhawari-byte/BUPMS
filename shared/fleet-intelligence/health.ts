/**
 * Fleet health aggregation — consumes boiler health scores only.
 */

import { resolveFleetStatus } from "./registry";
import type { FleetHealthSummary } from "./types";
import type { NormalizedBoilerSnapshot } from "./collector";

export function aggregateFleetHealth(
  boilers: NormalizedBoilerSnapshot[]
): FleetHealthSummary {
  if (boilers.length === 0) {
    return {
      averageScore: 0,
      lowestScore: 0,
      highestScore: 0,
      status: "Attention Required",
      boilerCount: 0,
      healthyCount: 0,
      attentionCount: 0,
      criticalCount: 0,
    };
  }

  const scores = boilers.map((b) => b.healthScore);
  const averageScore = Math.round(
    scores.reduce((s, v) => s + v, 0) / scores.length
  );
  const lowestScore = Math.min(...scores);
  const highestScore = Math.max(...scores);

  const healthyCount = boilers.filter(
    (b) =>
      b.entry.boilerHealth.healthStatus === "healthy" ||
      b.entry.boilerHealth.healthStatus === "excellent"
  ).length;

  const attentionCount = boilers.filter(
    (b) =>
      b.entry.boilerHealth.healthStatus === "attention" ||
      b.entry.boilerHealth.healthStatus === "warning" ||
      b.entry.situationAwareness.overallSituation === "Attention Required" ||
      b.entry.situationAwareness.overallSituation === "Degrading"
  ).length;

  const criticalCount = boilers.filter(
    (b) =>
      b.entry.boilerHealth.healthStatus === "critical" ||
      b.entry.situationAwareness.overallSituation === "Critical" ||
      b.entry.situationAwareness.overallSituation === "Emergency" ||
      b.entry.riskRadar.riskLevel === "Critical"
  ).length;

  const highRiskCount = boilers.filter(
    (b) =>
      b.entry.riskRadar.riskLevel === "Very High" ||
      b.entry.riskRadar.riskLevel === "High" ||
      b.entry.situationAwareness.overallSituation === "High Risk"
  ).length;

  const { status } = resolveFleetStatus(
    criticalCount,
    highRiskCount,
    attentionCount,
    0
  );

  return {
    averageScore,
    lowestScore,
    highestScore,
    status,
    boilerCount: boilers.length,
    healthyCount,
    attentionCount,
    criticalCount,
  };
}

export function findLowestHealthBoiler(
  boilers: NormalizedBoilerSnapshot[]
): NormalizedBoilerSnapshot | null {
  if (boilers.length === 0) return null;
  return [...boilers].sort((a, b) => a.healthScore - b.healthScore)[0];
}

export function findHighestEfficiencyBoiler(
  boilers: NormalizedBoilerSnapshot[]
): NormalizedBoilerSnapshot | null {
  if (boilers.length === 0) return null;
  return [...boilers].sort(
    (a, b) => b.efficiencyScore - a.efficiencyScore
  )[0];
}

export function findHighestFuelConsumer(
  boilers: NormalizedBoilerSnapshot[]
): NormalizedBoilerSnapshot | null {
  const withFuel = boilers.filter((b) => b.fuelIndex !== null);
  if (withFuel.length === 0) return null;
  return [...withFuel].sort(
    (a, b) => (b.fuelIndex ?? 0) - (a.fuelIndex ?? 0)
  )[0];
}
