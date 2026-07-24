/**
 * Engineering Signal Bus — public API.
 * Contracts, registry, publishing. No feature-layer imports.
 */

import {
  createSignalBatch,
  type SignalPublisher,
} from "./contracts/signal-publisher";
import type { SignalConsumerRegistration } from "./contracts/signal-consumer";
import {
  publishCapabilitySignals,
  type CapabilityProviderInput,
} from "./providers/capability-provider";
import { systemSignalPublisher } from "./providers/system-provider";
import type { EngineeringSignal, EngineeringSignalBatch } from "./types";

export type SignalBusPublishInput = CapabilityProviderInput;

const registeredPublishers: SignalPublisher[] = [systemSignalPublisher];
const registeredConsumers: SignalConsumerRegistration[] = [];

let latestBatch: EngineeringSignalBatch | null = null;
let latestSignals: EngineeringSignal[] = [];

export function registerSignalPublisher(publisher: SignalPublisher): void {
  const exists = registeredPublishers.find((p) => p.id === publisher.id);
  if (!exists) {
    registeredPublishers.push(publisher);
  }
}

export function registerSignalConsumer(
  registration: SignalConsumerRegistration
): void {
  registeredConsumers.push(registration);
}

/**
 * Publishes capability signals to the Signal Bus.
 * Caller provides capability outputs — bus does not run capabilities.
 */
export function publishSignals(
  input: SignalBusPublishInput
): EngineeringSignal[] {
  const equipmentId = input.equipmentId ?? "BLR-B-002";
  const timestamp = input.timestamp ?? "11 Jul 2026, 17:45";

  const capabilitySignals = publishCapabilitySignals({
    ...input,
    equipmentId,
    timestamp,
  });

  const systemSignals = systemSignalPublisher.publish(equipmentId, timestamp);

  latestSignals = [...capabilitySignals, ...systemSignals];
  latestBatch = createSignalBatch(
    "capability-provider",
    equipmentId,
    latestSignals,
    timestamp
  );

  return latestSignals;
}

export function getLatestSignals(): EngineeringSignal[] {
  return latestSignals;
}

export function getLatestBatch(): EngineeringSignalBatch | null {
  return latestBatch;
}

export function getRegisteredPublishers(): SignalPublisher[] {
  return [...registeredPublishers];
}

export function getRegisteredConsumers(): SignalConsumerRegistration[] {
  return [...registeredConsumers];
}

// Re-exports
export type {
  EngineeringSignal,
  EngineeringSignalBatch,
  NormalizedCapabilityOutput,
  SignalPublishResult,
} from "./types";
export { SIGNAL_CATEGORIES, SIGNAL_CATEGORY_LABELS } from "./categories";
export type { SignalCategory } from "./categories";
export {
  SIGNAL_SEVERITIES,
  SIGNAL_SEVERITY_LABELS,
  SIGNAL_SEVERITY_RANK,
} from "./severity";
export type { SignalSeverity } from "./severity";
export { SIGNAL_STATUSES, SIGNAL_STATUS_LABELS } from "./signal-status";
export type { SignalStatus } from "./signal-status";
export {
  SIGNAL_REGISTRY,
  getSignalRegistryEntry,
  getSignalsForCapability,
  registerSignal,
} from "./signal-registry";
export type { SignalRegistryEntry } from "./signal-registry";
export { buildEngineeringSignal, buildEngineeringSignals } from "./signal-builder";
export type { SignalBuilderInput } from "./signal-builder";
export {
  normalizeSignalToCapability,
  normalizeSignalsToCapabilities,
  normalizeActiveSignals,
  deriveImpactFromSignals,
} from "./signal-normalizer";
export {
  mapCapabilityOutputToSignals,
  getRoutesForSignal,
  DEFAULT_SIGNAL_ROUTES,
} from "./signal-mapper";
export type {
  SignalConsumerTarget,
  CapabilityToSignalMapper,
} from "./signal-mapper";
export {
  SIGNAL_CONSUMERS,
  filterSignals,
  matchesFilter,
} from "./signal-subscription";
export type {
  SignalConsumer,
  SignalSubscription,
  SignalSubscriptionFilter,
} from "./signal-subscription";
export type {
  SignalHistoryEntry,
  SignalHistorySequence,
  SignalTrend,
  SignalPredictionContract,
} from "./signal-history";
export {
  publishCapabilitySignals,
} from "./providers/capability-provider";
export type { CapabilityProviderInput } from "./providers/capability-provider";
export {
  publishCorrelationSignals,
} from "./providers/correlation-provider";
export type { CorrelationSignalInput } from "./providers/correlation-provider";
export { publishSystemHeartbeatSignal } from "./providers/system-provider";
export type { SignalPublisher } from "./contracts/signal-publisher";
export type { SignalConsumerRegistration } from "./contracts/signal-consumer";
export { DEFAULT_FILTERS, createSignalFilter } from "./contracts/signal-filter";
