/**
 * Severity interpretation — registry driven.
 */

import {
  escalateSeverity,
  mapSourceSeverity,
  severityToRiskLevel,
} from "./registry";
import type { RadarRiskLevel, RadarSeverity } from "./types";

export function determineSeverity(
  sourceSeverity: string,
  patternBaseSeverity?: RadarSeverity
): RadarSeverity {
  const mapped = mapSourceSeverity(sourceSeverity);
  if (patternBaseSeverity) {
    return escalateSeverity(mapped, patternBaseSeverity);
  }
  return mapped;
}

export function severityToLevel(severity: RadarSeverity): RadarRiskLevel {
  return severityToRiskLevel(severity);
}

export function maxSeverity(severities: RadarSeverity[]): RadarSeverity {
  const order: RadarSeverity[] = ["low", "medium", "high", "critical"];
  let max: RadarSeverity = "low";
  for (const s of severities) {
    if (order.indexOf(s) > order.indexOf(max)) max = s;
  }
  return max;
}
