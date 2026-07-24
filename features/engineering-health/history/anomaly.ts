/**
 * Rule-based anomaly detection — no AI.
 */

import { ANOMALY_RULES } from "./registry";
import type { HealthAnomaly, HealthHistoryEntry } from "./types";

function isWarningStatus(status: string): boolean {
  return status === "warning" || status === "attention" || status === "critical";
}

export function detectHealthAnomalies(
  entries: HealthHistoryEntry[]
): HealthAnomaly[] {
  if (entries.length < 2) return [];

  const anomalies: HealthAnomaly[] = [];

  for (let i = 1; i < entries.length; i++) {
    const prev = entries[i - 1];
    const curr = entries[i];
    const drop = prev.healthScore - curr.healthScore;
    const rise = curr.healthScore - prev.healthScore;

    if (drop >= ANOMALY_RULES.suddenDropThreshold) {
      anomalies.push({
        type: "sudden-health-drop",
        detectedAt: curr.timestamp,
        severity: drop >= 8 ? "high" : "medium",
        description: `Health score dropped ${drop} points (${prev.healthScore} → ${curr.healthScore}) within observation window.`,
        scoreBefore: prev.healthScore,
        scoreAfter: curr.healthScore,
      });
    }

    if (rise >= ANOMALY_RULES.suddenRecoveryThreshold) {
      anomalies.push({
        type: "sudden-recovery",
        detectedAt: curr.timestamp,
        severity: "low",
        description: `Health score recovered ${rise} points (${prev.healthScore} → ${curr.healthScore}).`,
        scoreBefore: prev.healthScore,
        scoreAfter: curr.healthScore,
      });
    }
  }

  const warningStreak = countConsecutiveWarnings(entries);
  if (warningStreak >= ANOMALY_RULES.repeatedWarningCount) {
    anomalies.push({
      type: "repeated-warning",
      detectedAt: entries[entries.length - 1].timestamp,
      severity: "high",
      description: `${warningStreak} consecutive health readings in warning or critical band.`,
    });
  }

  const oscillation = detectOscillation(entries);
  if (oscillation) {
    anomalies.push(oscillation);
  }

  return deduplicateAnomalies(anomalies);
}

function countConsecutiveWarnings(entries: HealthHistoryEntry[]): number {
  let streak = 0;
  for (let i = entries.length - 1; i >= 0; i--) {
    if (isWarningStatus(entries[i].healthStatus)) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

function detectOscillation(
  entries: HealthHistoryEntry[]
): HealthAnomaly | null {
  if (entries.length < 4) return null;

  let cycles = 0;
  for (let i = 2; i < entries.length; i++) {
    const d1 = entries[i - 1].healthScore - entries[i - 2].healthScore;
    const d2 = entries[i].healthScore - entries[i - 1].healthScore;
    if (
      Math.abs(d1) >= ANOMALY_RULES.oscillationMinDelta &&
      Math.abs(d2) >= ANOMALY_RULES.oscillationMinDelta &&
      d1 * d2 < 0
    ) {
      cycles++;
    }
  }

  if (cycles >= ANOMALY_RULES.oscillationMinCycles) {
    return {
      type: "oscillation",
      detectedAt: entries[entries.length - 1].timestamp,
      severity: "medium",
      description: `Health score oscillating — ${cycles} direction reversals detected. Possible control instability or measurement noise.`,
    };
  }

  return null;
}

function deduplicateAnomalies(anomalies: HealthAnomaly[]): HealthAnomaly[] {
  const seen = new Set<string>();
  return anomalies.filter((a) => {
    const key = `${a.type}-${a.detectedAt}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function buildAnomalySummary(anomalies: HealthAnomaly[]): string {
  if (anomalies.length === 0) {
    return "No anomalies detected in observation window.";
  }
  return anomalies
    .map((a) => `${a.type}: ${a.description}`)
    .join(" ");
}
