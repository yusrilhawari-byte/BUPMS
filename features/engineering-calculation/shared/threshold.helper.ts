import type {
  CalculationRating,
  CalculationStatus,
} from "@/features/engineering-calculation/types/calculation.types";

type HigherIsBetterThresholds = {
  excellent: number;
  good: number;
  warning: number;
  critical: number;
};

type LowerIsBetterThresholds = HigherIsBetterThresholds;

/** Evaluates status when higher values are better. */
export function evaluateHigherIsBetter(
  value: number,
  thresholds: HigherIsBetterThresholds
): CalculationStatus {
  if (value >= thresholds.excellent) return "EXCELLENT";
  if (value >= thresholds.good) return "GOOD";
  if (value >= thresholds.warning) return "WARNING";
  if (value >= thresholds.critical) return "CRITICAL";
  return "CRITICAL";
}

/** Evaluates status when lower values are better. */
export function evaluateLowerIsBetter(
  value: number,
  thresholds: LowerIsBetterThresholds
): CalculationStatus {
  if (value <= thresholds.excellent) return "EXCELLENT";
  if (value <= thresholds.good) return "GOOD";
  if (value <= thresholds.warning) return "WARNING";
  if (value <= thresholds.critical) return "CRITICAL";
  return "CRITICAL";
}

/** Evaluates status when value should fall within a range. */
export function evaluateInRange(
  value: number,
  excellent: { min: number; max: number },
  good: { min: number; max: number },
  warning: { min: number; max: number }
): CalculationStatus {
  if (value >= excellent.min && value <= excellent.max) return "EXCELLENT";
  if (value >= good.min && value <= good.max) return "GOOD";
  if (value >= warning.min && value <= warning.max) return "WARNING";
  return "CRITICAL";
}

/** Maps calculation status to letter rating. */
export function statusToRating(status: CalculationStatus): CalculationRating {
  switch (status) {
    case "EXCELLENT":
      return "A";
    case "GOOD":
      return "B";
    case "WARNING":
      return "C";
    case "CRITICAL":
      return "D";
    default:
      return "E";
  }
}

/** Builds interpretation from status and message template. */
export function buildInterpretation(
  status: CalculationStatus,
  messages: Partial<Record<CalculationStatus, string>>,
  fallback: string
): string {
  return messages[status] ?? fallback;
}
