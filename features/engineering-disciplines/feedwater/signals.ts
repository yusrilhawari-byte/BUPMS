/**
 * Feedwater discipline signal publishing via Signal Bus builder.
 */

import { buildEngineeringSignals } from "@/shared/signals";
import type { EngineeringSignal } from "@/shared/signals";
import type { SignalBuilderInput } from "@/shared/signals/signal-builder";

import type { FeedwaterCorrelationTag, FeedwaterDisciplineStatus, NormalizedFeedwaterCapability } from "./types";

const FEEDWATER_SIGNAL_TAGS = ["feedwater", "pump", "deaerator", "economizer", "condensate", "water", "thermal", "hydraulics", "energy", "boiler"];

function mapSeverity(status: FeedwaterDisciplineStatus): "low" | "medium" | "high" | "critical" {
  if (status === "critical") return "critical";
  if (status === "warning" || status === "attention") return "high";
  if (status === "healthy") return "medium";
  return "low";
}

const CAPABILITY_SIGNAL_MAP: Record<string, string> = {
  "feedwater-temperature": "feedwater-temperature-low",
  "feedwater-pressure": "feedwater-pressure-low",
  "feedwater-performance": "feedwater-flow-low",
  "feedwater-pump": "pump-performance-low",
  "deaerator-performance": "deaerator-performance-low",
  "economizer-performance": "economizer-performance-low",
  "condensate-return": "condensate-return-low",
  "makeup-water-ratio": "makeup-water-high",
};

export function publishFeedwaterSignals(
  equipmentId: string,
  timestamp: string,
  overallScore: number,
  overallStatus: FeedwaterDisciplineStatus,
  capabilities: NormalizedFeedwaterCapability[],
  correlationTags: FeedwaterCorrelationTag[]
): EngineeringSignal[] {
  const inputs: SignalBuilderInput[] = [];

  const statusCode =
    overallStatus === "excellent" || overallStatus === "healthy"
      ? "feedwater-healthy"
      : overallStatus === "warning" || overallStatus === "attention"
        ? "feedwater-warning"
        : "feedwater-critical";

  inputs.push({
    equipmentId, capabilityId: "feedwater", signalCode: statusCode,
    title: statusCode.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    description: `Feedwater discipline score ${overallScore}/100 — ${overallStatus}.`,
    severity: mapSeverity(overallStatus), confidence: 80,
    status: overallStatus === "excellent" || overallStatus === "healthy" ? "cleared" : "active",
    currentValue: overallScore, targetValue: 88, deviation: 88 - overallScore, unit: "score", timestamp,
    businessImpact: "Feedwater system energy and water impact.", recommendedAction: "Review feedwater intelligence evidence package.",
    correlationTags: FEEDWATER_SIGNAL_TAGS, metadata: { discipline: "feedwater" },
  });

  for (const cap of capabilities) {
    if (cap.signal !== "degraded") continue;
    const code = CAPABILITY_SIGNAL_MAP[cap.capabilityId];
    if (!code) continue;
    inputs.push({
      equipmentId, capabilityId: cap.capabilityId, signalCode: code, title: code.replace(/-/g, " "),
      description: cap.observation, severity: cap.status === "critical" ? "high" : "medium",
      confidence: cap.confidence, currentValue: cap.metricValue, targetValue: cap.metricValue - cap.deviation,
      deviation: cap.deviation, unit: cap.metricUnit, timestamp,
      businessImpact: cap.operationalImpact, recommendedAction: cap.recommendation,
      correlationTags: FEEDWATER_SIGNAL_TAGS,
    });
  }

  for (const tag of correlationTags) {
    const codeMap: Record<string, string> = {
      "heat-recovery-loss": "heat-recovery-loss",
      "steam-loss": "steam-loss-risk",
      "poor-deaeration": "feedwater-conditioning-risk",
      "hydraulic-instability": "feedwater-instability",
      "fuel-waste-risk": "heat-recovery-loss",
      "fuel-waste-external": "heat-recovery-loss",
    };
    const code = codeMap[tag.id] ?? `correlation-${tag.id}`;
    inputs.push({
      equipmentId, capabilityId: "feedwater", signalCode: code, title: tag.label, description: tag.reason,
      severity: tag.strength === "strong" ? "high" : "medium", confidence: 78,
      currentValue: overallScore, targetValue: 88, deviation: 88 - overallScore, unit: "score", timestamp,
      businessImpact: tag.reason, recommendedAction: `Investigate: ${tag.capabilities.join(", ")}.`,
      correlationTags: [...FEEDWATER_SIGNAL_TAGS, tag.id],
    });
  }

  return buildEngineeringSignals(inputs);
}
