import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";

/** Indexes CalculationResult array by formula name. */
export function indexByFormulaName(
  results: CalculationResult[]
): Map<string, CalculationResult> {
  const map = new Map<string, CalculationResult>();

  for (const result of results) {
    map.set(result.formulaName, result);
  }

  return map;
}

/** Finds a CalculationResult by formula name. */
export function findResult(
  results: CalculationResult[],
  formulaName: string
): CalculationResult | null {
  return results.find((result) => result.formulaName === formulaName) ?? null;
}

/** Checks if result status is degraded (WARNING or CRITICAL). */
export function isDegraded(result: CalculationResult | null): boolean {
  if (!result) return false;
  return result.status === "WARNING" || result.status === "CRITICAL";
}

/** Checks if result status is critical. */
export function isCritical(result: CalculationResult | null): boolean {
  return result?.status === "CRITICAL";
}

/** Groups historical results by formula name. */
export function groupHistoricalByFormula(
  historical: CalculationResult[][]
): Map<string, CalculationResult[]> {
  const grouped = new Map<string, CalculationResult[]>();

  for (const snapshot of historical) {
    for (const result of snapshot) {
      const existing = grouped.get(result.formulaName) ?? [];
      existing.push(result);
      grouped.set(result.formulaName, existing);
    }
  }

  return grouped;
}

/** Extracts numeric values from historical results for a formula. */
export function extractHistoricalValues(
  historical: CalculationResult[][],
  formulaName: string
): number[] {
  const values: number[] = [];

  for (const snapshot of historical) {
    const result = findResult(snapshot, formulaName);
    if (result) values.push(result.value);
  }

  return values;
}
