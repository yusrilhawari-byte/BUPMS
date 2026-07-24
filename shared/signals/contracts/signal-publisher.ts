/**
 * Signal Publisher contract.
 * Engineering Capabilities publish via implementations of this contract.
 */

import type { EngineeringSignal, EngineeringSignalBatch, SignalPublishResult } from "../types";

export type SignalPublisher = {
  id: string;
  title: string;
  sourceType: "capability" | "correlation" | "system";
  /** Publish standardized engineering signals */
  publish: (
    equipmentId: string,
    timestamp: string
  ) => EngineeringSignal[];
};

export type SignalBusPublisher = {
  register: (publisher: SignalPublisher) => void;
  publishAll: (
    equipmentId: string,
    timestamp: string
  ) => SignalPublishResult[];
  getSignals: () => EngineeringSignal[];
  getLatestBatch: () => EngineeringSignalBatch | null;
  clear: () => void;
};

export function createSignalBatch(
  sourceId: string,
  equipmentId: string,
  signals: EngineeringSignal[],
  publishedAt: string
): EngineeringSignalBatch {
  return {
    sourceId,
    equipmentId,
    publishedAt,
    signals,
  };
}

export function createPublishResult(
  batch: EngineeringSignalBatch
): SignalPublishResult {
  return {
    batch,
    signalCount: batch.signals.length,
  };
}
