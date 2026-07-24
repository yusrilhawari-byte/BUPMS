/**
 * Signal Mapper — generic capability output → signal → consumer mapping.
 */

import type { EngineeringSignal } from "./types";
import type { SignalBuilderInput } from "./signal-builder";
import { buildEngineeringSignal } from "./signal-builder";

export type SignalMapperContext = {
  equipmentId: string;
  timestamp: string;
};

export type CapabilityToSignalMapper<TCapabilityOutput> = (
  output: TCapabilityOutput,
  context: SignalMapperContext
) => EngineeringSignal[];

export function mapCapabilityOutputToSignals<T>(
  output: T,
  mapper: CapabilityToSignalMapper<T>,
  context: SignalMapperContext
): EngineeringSignal[] {
  return mapper(output, context);
}

export function mapBuilderInputsToSignals(
  inputs: SignalBuilderInput[]
): EngineeringSignal[] {
  return inputs.map(buildEngineeringSignal);
}

export type SignalConsumerTarget =
  | "correlation-engine"
  | "evidence-builder"
  | "jarvis"
  | "mission-control"
  | "timeline"
  | "alarm"
  | "report"
  | "api"
  | "digital-twin"
  | "notification";

export type SignalRoute = {
  signalCode: string;
  targets: SignalConsumerTarget[];
};

export const DEFAULT_SIGNAL_ROUTES: SignalRoute[] = [
  {
    signalCode: "boiler-efficiency-low",
    targets: ["correlation-engine", "evidence-builder", "jarvis", "mission-control"],
  },
  {
    signalCode: "specific-gas-high",
    targets: ["correlation-engine", "evidence-builder", "jarvis", "mission-control"],
  },
  {
    signalCode: "correlation-detected",
    targets: ["jarvis", "mission-control", "alarm", "notification"],
  },
];

export function getRoutesForSignal(signalCode: string): SignalConsumerTarget[] {
  return (
    DEFAULT_SIGNAL_ROUTES.find((r) => r.signalCode === signalCode)?.targets ?? []
  );
}
