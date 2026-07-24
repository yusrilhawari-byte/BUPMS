/**
 * Signal Subscription contracts.
 * Every consumer implements SignalConsumer — contracts only.
 */

import type { EngineeringSignal, EngineeringSignalBatch } from "./types";
import type { SignalConsumerTarget } from "./signal-mapper";

export type SignalSubscriptionFilter = {
  equipmentIds?: string[];
  capabilityIds?: string[];
  signalCodes?: string[];
  categories?: string[];
  severities?: string[];
  statuses?: string[];
  correlationTags?: string[];
};

export type SignalSubscription = {
  id: string;
  consumerId: SignalConsumerTarget;
  filter: SignalSubscriptionFilter;
  createdAt: string;
  active: boolean;
};

export type SignalDelivery = {
  subscriptionId: string;
  consumerId: SignalConsumerTarget;
  batch: EngineeringSignalBatch;
  deliveredAt: string;
};

export type SignalConsumer = {
  id: SignalConsumerTarget;
  title: string;
  /** Future: handle incoming signal batch */
  consume?: (batch: EngineeringSignalBatch) => void;
};

export const SIGNAL_CONSUMERS: SignalConsumer[] = [
  { id: "correlation-engine", title: "Correlation Engine" },
  { id: "evidence-builder", title: "Evidence Builder" },
  { id: "jarvis", title: "JARVIS Recommendation" },
  { id: "mission-control", title: "Mission Control Dashboard" },
  { id: "timeline", title: "Timeline Engine" },
  { id: "alarm", title: "Alarm Engine" },
  { id: "report", title: "Report Generator" },
  { id: "api", title: "REST / GraphQL API" },
  { id: "digital-twin", title: "Digital Twin" },
  { id: "notification", title: "Notification Service" },
];

export function matchesFilter(
  signal: EngineeringSignal,
  filter: SignalSubscriptionFilter
): boolean {
  if (
    filter.equipmentIds?.length &&
    !filter.equipmentIds.includes(signal.equipmentId)
  ) {
    return false;
  }
  if (
    filter.capabilityIds?.length &&
    !filter.capabilityIds.includes(signal.capabilityId)
  ) {
    return false;
  }
  if (
    filter.signalCodes?.length &&
    !filter.signalCodes.includes(signal.signalCode)
  ) {
    return false;
  }
  if (
    filter.categories?.length &&
    !filter.categories.includes(signal.category)
  ) {
    return false;
  }
  if (
    filter.severities?.length &&
    !filter.severities.includes(signal.severity)
  ) {
    return false;
  }
  if (
    filter.statuses?.length &&
    !filter.statuses.includes(signal.status)
  ) {
    return false;
  }
  if (filter.correlationTags?.length) {
    const hasTag = filter.correlationTags.some((tag) =>
      signal.correlationTags.includes(tag)
    );
    if (!hasTag) return false;
  }
  return true;
}

export function filterSignals(
  signals: EngineeringSignal[],
  filter: SignalSubscriptionFilter
): EngineeringSignal[] {
  return signals.filter((signal) => matchesFilter(signal, filter));
}
