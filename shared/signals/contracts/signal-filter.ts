/**
 * Signal Filter contract.
 * Consumers define filters to receive relevant signals only.
 */

import type { EngineeringSignal } from "../types";
import type {
  SignalSubscription,
  SignalSubscriptionFilter,
} from "../signal-subscription";
import { filterSignals } from "../signal-subscription";

export type SignalFilter = {
  id: string;
  name: string;
  criteria: SignalSubscriptionFilter;
  apply: (signals: EngineeringSignal[]) => EngineeringSignal[];
};

export function createSignalFilter(
  id: string,
  name: string,
  criteria: SignalSubscriptionFilter
): SignalFilter {
  return {
    id,
    name,
    criteria,
    apply: (signals) => filterSignals(signals, criteria),
  };
}

export function applySubscription(
  signals: EngineeringSignal[],
  subscription: SignalSubscription
): EngineeringSignal[] {
  if (!subscription.active) return [];
  return filterSignals(signals, subscription.filter);
}

export const DEFAULT_FILTERS = {
  correlationEngine: createSignalFilter("filter-correlation", "Correlation Engine Filter", {
    statuses: ["active"],
    correlationTags: ["efficiency", "gas", "combustion"],
  }),
  jarvis: createSignalFilter("filter-jarvis", "JARVIS Filter", {
    statuses: ["active"],
    severities: ["medium", "high", "critical"],
  }),
  missionControl: createSignalFilter("filter-mission-control", "Mission Control Filter", {
    statuses: ["active"],
  }),
  alarm: createSignalFilter("filter-alarm", "Alarm Filter", {
    statuses: ["active"],
    severities: ["high", "critical"],
  }),
};
