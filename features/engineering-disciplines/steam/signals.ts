/**
 * Steam discipline signal publishing via Signal Bus builder.
 */

import { buildEngineeringSignals } from "@/shared/signals";
import type { EngineeringSignal } from "@/shared/signals";
import type { SignalBuilderInput } from "@/shared/signals/signal-builder";

import type { NormalizedSteamCapability, SteamCorrelationTag, SteamDisciplineStatus } from "./types";

const STEAM_SIGNAL_TAGS = ["steam", "header", "distribution", "pressure", "temperature", "energy", "flash-tank", "production", "boiler"];

function mapSeverity(status: SteamDisciplineStatus): "low" | "medium" | "high" | "critical" {
  if (status === "critical") return "critical";
  if (status === "warning" || status === "attention") return "high";
  if (status === "healthy") return "medium";
  return "low";
}

const CAPABILITY_SIGNAL_MAP: Record<string, string> = {
  "steam-production": "steam-production-low",
  "steam-pressure": "steam-pressure-low",
  "steam-temperature": "steam-temperature-low",
  "steam-quality": "steam-quality-low",
  "steam-header": "steam-distribution-loss",
  "steam-distribution": "steam-distribution-loss",
  "steam-demand": "steam-demand-high",
  "flash-tank-performance": "flash-tank-performance-low",
};

export function publishSteamSignals(
  equipmentId: string,
  timestamp: string,
  overallScore: number,
  overallStatus: SteamDisciplineStatus,
  capabilities: NormalizedSteamCapability[],
  correlationTags: SteamCorrelationTag[]
): EngineeringSignal[] {
  const inputs: SignalBuilderInput[] = [];

  const statusCode =
    overallStatus === "excellent" || overallStatus === "healthy"
      ? "steam-healthy"
      : overallStatus === "warning" || overallStatus === "attention"
        ? "steam-warning"
        : "steam-critical";

  inputs.push({
    equipmentId, capabilityId: "steam", signalCode: statusCode,
    title: statusCode.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    description: `Steam discipline score ${overallScore}/100 — ${overallStatus}.`,
    severity: mapSeverity(overallStatus), confidence: 80,
    status: overallStatus === "excellent" || overallStatus === "healthy" ? "cleared" : "active",
    currentValue: overallScore, targetValue: 88, deviation: 88 - overallScore, unit: "score", timestamp,
    businessImpact: "Steam system energy and production impact.", recommendedAction: "Review steam intelligence evidence package.",
    correlationTags: STEAM_SIGNAL_TAGS, metadata: { discipline: "steam" },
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
      correlationTags: STEAM_SIGNAL_TAGS,
    });
  }

  for (const tag of correlationTags) {
    const codeMap: Record<string, string> = {
      "distribution-loss": "steam-distribution-loss",
      "wet-steam-risk": "wet-steam-risk",
      "capacity-limitation": "steam-capacity-limit",
      "energy-recovery-loss": "energy-recovery-loss",
      "flash-recovery-loss": "energy-recovery-loss",
      "steam-capacity-limit": "steam-capacity-limit",
      "utilization-inefficiency": "steam-utilization-loss",
      "steam-side-restriction": "steam-production-low",
      "condensation-loss": "steam-quality-low",
      "distribution-instability": "steam-distribution-loss",
    };
    const code = codeMap[tag.id] ?? `correlation-${tag.id}`;
    inputs.push({
      equipmentId, capabilityId: "steam", signalCode: code, title: tag.label, description: tag.reason,
      severity: tag.strength === "strong" ? "high" : "medium", confidence: 78,
      currentValue: overallScore, targetValue: 88, deviation: 88 - overallScore, unit: "score", timestamp,
      businessImpact: tag.reason, recommendedAction: `Investigate: ${tag.capabilities.join(", ")}.`,
      correlationTags: [...STEAM_SIGNAL_TAGS, tag.id],
    });
  }

  return buildEngineeringSignals(inputs);
}
