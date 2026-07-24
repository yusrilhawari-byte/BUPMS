/**
 * Correlation Signal Provider.
 * Publishes correlation signals from normalized input — no feature imports.
 */

import { buildEngineeringSignal } from "../signal-builder";
import type { SignalPublisher } from "../contracts/signal-publisher";
import type { EngineeringSignal } from "../types";

export type CorrelationSignalInput = {
  equipmentId: string;
  timestamp: string;
  strongCorrelations: number;
  summary: string;
  mostProbableCause: string;
  confidence: number;
  priorityLevel: string;
  businessImpactSummary: string;
  recommendation: string;
};

export function publishCorrelationSignals(
  input: CorrelationSignalInput
): EngineeringSignal[] {
  if (input.strongCorrelations <= 0) return [];

  return [
    buildEngineeringSignal({
      equipmentId: input.equipmentId,
      capabilityId: "engineering-correlation",
      signalCode: "correlation-detected",
      title: "Engineering Correlation Detected",
      description: input.summary,
      severity:
        input.priorityLevel === "critical"
          ? "critical"
          : input.priorityLevel === "high"
            ? "high"
            : "medium",
      confidence: input.confidence,
      status: "active",
      currentValue: input.strongCorrelations,
      targetValue: 0,
      deviation: input.strongCorrelations,
      unit: "correlations",
      timestamp: input.timestamp,
      businessImpact: input.businessImpactSummary,
      recommendedAction: input.recommendation,
      correlationTags: ["correlation", "system"],
      metadata: {
        priority: input.priorityLevel,
        confidence: input.confidence,
        mostProbableCause: input.mostProbableCause,
      },
    }),
  ];
}

export const correlationSignalPublisher: SignalPublisher = {
  id: "correlation-provider",
  title: "Engineering Correlation Signal Provider",
  sourceType: "correlation",
  publish: () => [],
};
