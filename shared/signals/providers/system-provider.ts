/**
 * System Signal Provider.
 * Publishes platform-level engineering signals — foundation only.
 */

import { buildEngineeringSignal } from "../signal-builder";
import type { SignalPublisher } from "../contracts/signal-publisher";
import type { EngineeringSignal } from "../types";

export function publishSystemHeartbeatSignal(
  equipmentId: string = "BLR-B-002",
  timestamp: string = "11 Jul 2026, 17:45"
): EngineeringSignal {
  return buildEngineeringSignal({
    equipmentId,
    capabilityId: "system",
    signalCode: "system-heartbeat",
    title: "BUPMS Signal Bus Active",
    description: "Engineering Signal Bus is operational and accepting publications.",
    severity: "normal",
    confidence: 100,
    status: "active",
    currentValue: 1,
    targetValue: 1,
    deviation: 0,
    unit: "status",
    timestamp,
    businessImpact: "No business impact — system status signal.",
    recommendedAction: "No action required.",
    correlationTags: ["system"],
    metadata: { busVersion: "1.0" },
  });
}

export const systemSignalPublisher: SignalPublisher = {
  id: "system-provider",
  title: "BUPMS System Signal Provider",
  sourceType: "system",
  publish: (equipmentId, timestamp) => [
    publishSystemHeartbeatSignal(equipmentId, timestamp),
  ],
};
