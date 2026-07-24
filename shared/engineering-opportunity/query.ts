/**
 * Engineering Opportunity query API.
 */

import { runEngineeringOpportunity } from "./opportunity-engine";
import type {
  EngineeringOpportunityInput,
  EngineeringOpportunityResult,
  OpportunityItem,
  OwnerAssignment,
} from "./types";

let lastResult: EngineeringOpportunityResult | null = null;

export function runEngineeringOpportunityQuery(
  input: EngineeringOpportunityInput
): EngineeringOpportunityResult {
  const result = runEngineeringOpportunity(input);
  lastResult = result;
  return result;
}

function requireResult(
  result?: EngineeringOpportunityResult
): EngineeringOpportunityResult {
  const r = result ?? lastResult;
  if (!r) {
    throw new Error(
      "No engineering opportunity result available. Call runEngineeringOpportunity() first."
    );
  }
  return r;
}

export function getTopOpportunity(
  result?: EngineeringOpportunityResult
): OpportunityItem | null {
  return requireResult(result).topOpportunity;
}

export function getOpportunityQueue(
  result?: EngineeringOpportunityResult
): OpportunityItem[] {
  return requireResult(result).opportunityQueue;
}

export function getFuelOpportunities(
  result?: EngineeringOpportunityResult
): OpportunityItem[] {
  return requireResult(result).fuelSavingOpportunities;
}

export function getWaterOpportunities(
  result?: EngineeringOpportunityResult
): OpportunityItem[] {
  return requireResult(result).waterSavingOpportunities;
}

export function getSteamOpportunities(
  result?: EngineeringOpportunityResult
): OpportunityItem[] {
  return requireResult(result).steamSavingOpportunities;
}

export function getMaintenanceOpportunities(
  result?: EngineeringOpportunityResult
): OpportunityItem[] {
  return requireResult(result).maintenanceOpportunities;
}

export function getOwnerAssignmentsQuery(
  result?: EngineeringOpportunityResult
): OwnerAssignment[] {
  return requireResult(result).ownerAssignments;
}

export { runEngineeringOpportunity };
