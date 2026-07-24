/**
 * Capability Signal Provider.
 * Generic signal publishing — feature-specific mapping lives in signal-bus-bridge.
 */

import { buildEngineeringSignals } from "../signal-builder";
import type { SignalBuilderInput } from "../signal-builder";
import type { SignalPublisher } from "../contracts/signal-publisher";
import type { EngineeringSignal } from "../types";

export type CapabilityProviderInput = {
  signalInputs: SignalBuilderInput[];
  equipmentId?: string;
  timestamp?: string;
};

export function publishCapabilitySignals(
  input: CapabilityProviderInput
): EngineeringSignal[] {
  const signals = buildEngineeringSignals(input.signalInputs);
  return signals.filter((s) => s.status === "active");
}

export const capabilitySignalPublisher: SignalPublisher = {
  id: "capability-provider",
  title: "Engineering Capability Signal Provider",
  sourceType: "capability",
  publish: () => [],
};
