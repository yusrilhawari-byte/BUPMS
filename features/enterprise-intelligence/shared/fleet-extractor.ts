import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";

export { createValidator, type ValidationResult };

/** Validates FleetIntelligenceReport input. */
export function validateFleetIntelligenceReportInput(
  report: FleetIntelligenceReport
): ValidationResult {
  if (!report) {
    return {
      valid: false,
      errors: [{ field: "report", message: "Fleet intelligence report is required." }],
    };
  }

  const errors: { field: string; message: string }[] = [];

  if (!report.fleet) {
    errors.push({ field: "fleet", message: "Fleet aggregate is required." });
  }

  if (!Array.isArray(report.plants)) {
    errors.push({ field: "plants", message: "Plants array is required." });
  }

  if (typeof report.fleetHealth !== "number") {
    errors.push({ field: "fleetHealth", message: "Fleet health is required." });
  }

  return { valid: errors.length === 0, errors };
}

/** Clamps a value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Rounds to specified decimal places. */
export function roundTo(value: number, decimals: number = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/** Computes fleet average for a plant metric field. */
export function fleetAverage(
  report: FleetIntelligenceReport,
  fn: (plant: FleetIntelligenceReport["plants"][0]) => number
): number {
  if (report.plants.length === 0) return 0;
  return Math.round(
    report.plants.reduce((s, p) => s + fn(p), 0) / report.plants.length
  );
}

/** Gets benchmark fleet average for a metric type. */
export function getBenchmarkAverage(
  report: FleetIntelligenceReport,
  metricType: string
): number {
  const benchmark = report.benchmark.find((b) => b.metricType === metricType);
  return benchmark?.fleetAverage ?? 0;
}

/** Determines KPI trend from value vs target. */
export function valueToTrend(
  value: number,
  target: number
): "IMPROVING" | "STABLE" | "DECLINING" {
  if (value >= target) return "IMPROVING";
  if (value >= target * 0.9) return "STABLE";
  return "DECLINING";
}

/** Determines KPI status from value vs target. */
export function valueToStatus(
  value: number,
  target: number
): "ON_TARGET" | "BELOW_TARGET" | "ABOVE_TARGET" {
  return value >= target ? "ON_TARGET" : "BELOW_TARGET";
}

/** Maps risk score to severity. */
export function scoreToSeverity(
  score: number
): "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" {
  if (score >= 80) return "CRITICAL";
  if (score >= 60) return "HIGH";
  if (score >= 40) return "MEDIUM";
  return "LOW";
}
