/**
 * Signal Builder — converts capability outputs to EngineeringSignal[].
 * No UI. No calculations. Builder only.
 */

import type { EngineeringSignal } from "./types";
import type { SignalRegistryEntry } from "./signal-registry";
import { getSignalRegistryEntry } from "./signal-registry";
import type { SignalSeverity } from "./severity";
import type { SignalStatus } from "./signal-status";

export type SignalBuilderInput = {
  equipmentId: string;
  capabilityId: string;
  signalCode: string;
  title: string;
  description: string;
  severity: SignalSeverity;
  confidence: number;
  status?: SignalStatus;
  currentValue: number;
  targetValue: number;
  deviation: number;
  unit: string;
  timestamp: string;
  businessImpact: string;
  recommendedAction: string;
  correlationTags?: string[];
  metadata?: Record<string, string | number | boolean>;
};

function resolveRegistryEntry(
  signalCode: string,
  capabilityId: string
): SignalRegistryEntry | undefined {
  return (
    getSignalRegistryEntry(signalCode) ??
    getSignalRegistryEntry(`${capabilityId}-${signalCode}`)
  );
}

export function buildEngineeringSignal(
  input: SignalBuilderInput
): EngineeringSignal {
  const registryEntry = resolveRegistryEntry(
    input.signalCode,
    input.capabilityId
  );

  return {
    id: `sig-${input.capabilityId}-${input.signalCode}-${input.equipmentId}`,
    equipmentId: input.equipmentId,
    capabilityId: input.capabilityId,
    category: registryEntry?.category ?? "performance",
    signalCode: input.signalCode,
    title: input.title,
    description: input.description,
    severity: input.severity,
    confidence: input.confidence,
    status: input.status ?? "active",
    currentValue: input.currentValue,
    targetValue: input.targetValue,
    deviation: input.deviation,
    unit: input.unit,
    timestamp: input.timestamp,
    businessImpact: input.businessImpact,
    recommendedAction: input.recommendedAction,
    correlationTags:
      input.correlationTags ?? registryEntry?.correlationTags ?? [],
    metadata: input.metadata ?? {},
  };
}

export function buildEngineeringSignals(
  inputs: SignalBuilderInput[]
): EngineeringSignal[] {
  return inputs.map(buildEngineeringSignal);
}
