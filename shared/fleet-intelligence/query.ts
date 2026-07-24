/**
 * Fleet Intelligence query API.
 */

import { runFleetIntelligence } from "./fleet-engine";
import type {
  FleetInput,
  FleetIntelligenceResult,
  FleetRankingEntry,
} from "./types";

let lastResult: FleetIntelligenceResult | null = null;

export function runFleetIntelligenceQuery(
  input: FleetInput
): FleetIntelligenceResult {
  const result = runFleetIntelligence(input);
  lastResult = result;
  return result;
}

function requireResult(
  result?: FleetIntelligenceResult
): FleetIntelligenceResult {
  const r = result ?? lastResult;
  if (!r) {
    throw new Error(
      "No fleet intelligence result available. Call runFleetIntelligence() first."
    );
  }
  return r;
}

export function getFleetHealth(
  result?: FleetIntelligenceResult
): FleetIntelligenceResult["fleetHealth"] {
  return requireResult(result).fleetHealth;
}

export function getFleetRanking(
  result?: FleetIntelligenceResult
): FleetRankingEntry[] {
  return requireResult(result).fleetRanking;
}

export function getFleetRisk(
  result?: FleetIntelligenceResult
): FleetIntelligenceResult["fleetRisk"] {
  return requireResult(result).fleetRisk;
}

export function getFleetOpportunities(
  result?: FleetIntelligenceResult
): FleetIntelligenceResult["fleetOpportunity"] {
  return requireResult(result).fleetOpportunity;
}

export function getFleetCapacity(
  result?: FleetIntelligenceResult
): FleetIntelligenceResult["fleetCapacity"] {
  return requireResult(result).fleetCapacity;
}

export function getBestBoiler(
  result?: FleetIntelligenceResult
): FleetIntelligenceResult["bestPerformingBoiler"] {
  return requireResult(result).bestPerformingBoiler;
}

export function getWorstBoiler(
  result?: FleetIntelligenceResult
): FleetIntelligenceResult["lowestHealthBoiler"] {
  return requireResult(result).lowestHealthBoiler;
}

export { runFleetIntelligence };
