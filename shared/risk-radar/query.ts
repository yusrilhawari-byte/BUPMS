/**
 * Risk Radar query API.
 */

import { runRiskRadar } from "./engine";
import type {
  EmergingRisk,
  RiskRadarInput,
  RiskRadarResult,
  RiskTimelineEntry,
} from "./types";

let lastResult: RiskRadarResult | null = null;

export function runRiskRadarQuery(input: RiskRadarInput): RiskRadarResult {
  const result = runRiskRadar(input);
  lastResult = result;
  return result;
}

function requireResult(result?: RiskRadarResult): RiskRadarResult {
  const r = result ?? lastResult;
  if (!r) {
    throw new Error(
      "No risk radar result available. Call runRiskRadar() first."
    );
  }
  return r;
}

export function getHighestRisk(
  result?: RiskRadarResult
): EmergingRisk | null {
  return requireResult(result).highestRisk;
}

export function getEmergingRisks(
  result?: RiskRadarResult
): EmergingRisk[] {
  return requireResult(result).emergingRisks;
}

export function getMonitoringItems(
  result?: RiskRadarResult
): string[] {
  return requireResult(result).monitoringItems;
}

export function getRiskTimeline(
  result?: RiskRadarResult
): RiskTimelineEntry[] {
  return requireResult(result).riskTimeline;
}

export { runRiskRadar };
