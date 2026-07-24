/**
 * Correlation Engine — evaluates relationships between capability outputs.
 * Does NOT perform engineering calculations.
 */

import { CORRELATION_RULES } from "./correlation-rules";
import { areCapabilitiesRelated } from "./registry";
import type { CapabilityResult, Correlation } from "./types";

function findCapability(
  capabilities: CapabilityResult[],
  id: string
): CapabilityResult | undefined {
  return capabilities.find((c) => c.capabilityId === id);
}

function evaluateRule(
  rule: (typeof CORRELATION_RULES)[number],
  capabilities: CapabilityResult[]
): Correlation | null {
  const capA = findCapability(capabilities, rule.capabilityA);
  const capB = findCapability(capabilities, rule.capabilityB);

  if (!capA || !capB) return null;

  const signalAMatch = capA.signal === rule.signalA;
  const signalBMatch = capB.signal === rule.signalB;

  if (!signalAMatch || !signalBMatch) return null;

  return {
    id: `corr-${rule.id}`,
    ruleId: rule.id,
    capabilityA: rule.capabilityA,
    capabilityB: rule.capabilityB,
    type: rule.type,
    strength: rule.strength,
    reason: rule.reason,
    supportingCapabilities: [rule.capabilityA, rule.capabilityB],
  };
}

function buildNoRelationEntry(
  capA: CapabilityResult,
  capB: CapabilityResult
): Correlation {
  return {
    id: `corr-none-${capA.capabilityId}-${capB.capabilityId}`,
    ruleId: "no-relation",
    capabilityA: capA.capabilityId,
    capabilityB: capB.capabilityId,
    type: "none",
    strength: "none",
    reason: `No active engineering correlation detected between ${capA.title} and ${capB.title} at current operating conditions.`,
    supportingCapabilities: [capA.capabilityId, capB.capabilityId],
  };
}

export function evaluateCorrelations(
  capabilities: CapabilityResult[]
): Correlation[] {
  const matched: Correlation[] = [];
  const matchedPairs = new Set<string>();

  for (const rule of CORRELATION_RULES) {
    const result = evaluateRule(rule, capabilities);
    if (result) {
      matched.push(result);
      matchedPairs.add(
        [result.capabilityA, result.capabilityB].sort().join(":")
      );
    }
  }

  for (let i = 0; i < capabilities.length; i++) {
    for (let j = i + 1; j < capabilities.length; j++) {
      const capA = capabilities[i];
      const capB = capabilities[j];
      const pairKey = [capA.capabilityId, capB.capabilityId].sort().join(":");

      if (matchedPairs.has(pairKey)) continue;
      if (!areCapabilitiesRelated(capA.capabilityId, capB.capabilityId)) {
        continue;
      }

      matched.push(buildNoRelationEntry(capA, capB));
    }
  }

  if (matched.length === 0 && capabilities.length >= 2) {
    return [
      {
        id: "corr-unknown",
        ruleId: "unknown",
        capabilityA: capabilities[0].capabilityId,
        capabilityB: capabilities[1].capabilityId,
        type: "unknown",
        strength: "weak",
        reason:
          "Insufficient correlated signals detected. Additional capability data may be required for conclusive engineering correlation.",
        supportingCapabilities: capabilities.map((c) => c.capabilityId),
      },
    ];
  }

  return matched.filter((c) => c.strength !== "none");
}
