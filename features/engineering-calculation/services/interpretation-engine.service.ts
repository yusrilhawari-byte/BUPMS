import type {
  CalculationResult,
  CalculationStatus,
  InterpretationOutput,
} from "@/features/engineering-calculation/types/calculation.types";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";

/**
 * Central interpretation engine for engineering calculation results.
 * Formulas produce interpretation inline; this service provides
 * post-calculation enrichment and generic interpretation utilities.
 */
export class InterpretationEngine {
  enrich(result: CalculationResult): CalculationResult {
    return {
      ...result,
      interpretation: this.formatInterpretation(result),
    };
  }

  interpretFromThresholds(
    value: number,
    unit: string,
    thresholds: {
      evaluate: (value: number) => CalculationStatus;
      messages: Partial<Record<CalculationStatus, string>>;
      fallback: string;
    }
  ): InterpretationOutput {
    const status = thresholds.evaluate(value);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, thresholds.messages, thresholds.fallback),
    };
  }

  formatInterpretation(result: CalculationResult): string {
    return `${result.value} ${result.unit} — ${result.status} (${result.rating}): ${result.interpretation}`;
  }

  summarize(results: CalculationResult[]): {
    total: number;
    byStatus: Record<CalculationStatus, number>;
    byRating: Record<string, number>;
  } {
    const byStatus: Record<CalculationStatus, number> = {
      EXCELLENT: 0,
      GOOD: 0,
      WARNING: 0,
      CRITICAL: 0,
      UNKNOWN: 0,
    };

    const byRating: Record<string, number> = {};

    for (const result of results) {
      byStatus[result.status] += 1;
      byRating[result.rating] = (byRating[result.rating] ?? 0) + 1;
    }

    return { total: results.length, byStatus, byRating };
  }
}

export const interpretationEngine = new InterpretationEngine();
