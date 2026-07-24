/**
 * Signal Consumer contract.
 * All BUPMS consumers subscribe via this contract — no implementations.
 */

import type { EngineeringSignalBatch } from "../types";
import type { SignalConsumerTarget } from "../signal-mapper";
import type { SignalConsumer } from "../signal-subscription";

export type SignalConsumerHandler = {
  consumerId: SignalConsumerTarget;
  title: string;
  /** Future: process signal batch and return consumer-specific result */
  handle: (batch: EngineeringSignalBatch) => unknown;
};

export type SignalConsumerRegistration = {
  consumer: SignalConsumer;
  handler?: SignalConsumerHandler["handle"];
  subscribedAt: string;
};

export type SignalBusConsumer = {
  register: (registration: SignalConsumerRegistration) => void;
  deliver: (batch: EngineeringSignalBatch) => void;
  getRegistrations: () => SignalConsumerRegistration[];
};

export function createConsumerRegistration(
  consumer: SignalConsumer,
  handler?: SignalConsumerHandler["handle"]
): SignalConsumerRegistration {
  return {
    consumer,
    handler,
    subscribedAt: new Date().toISOString(),
  };
}
