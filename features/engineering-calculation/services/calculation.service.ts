import { fail, ok, type Result } from "@/lib/core/application/result";
import type {
  CalculationResult,
  FormulaCategory,
  RegisteredFormula,
} from "@/features/engineering-calculation/types/calculation.types";
import { formulaRegistry } from "@/features/engineering-calculation/registry/formula-registry";

/**
 * Stateless calculation service — dispatches to registered formulas.
 */
export class CalculationService {
  execute(
    formulaName: string,
    input: Record<string, unknown>
  ): Result<CalculationResult> {
    const formula = formulaRegistry.get(formulaName);

    if (!formula) {
      return fail(`Formula "${formulaName}" is not registered.`);
    }

    return formula.execute(input);
  }

  listFormulas(): RegisteredFormula[] {
    return formulaRegistry.list();
  }

  listByCategory(category: FormulaCategory): RegisteredFormula[] {
    return formulaRegistry.listByCategory(category);
  }

  hasFormula(name: string): boolean {
    return formulaRegistry.has(name);
  }

  count(): number {
    return formulaRegistry.count();
  }
}

export const calculationService = new CalculationService();

/** Convenience function for direct formula execution. */
export function executeCalculation(
  formulaName: string,
  input: Record<string, unknown>
): Result<CalculationResult> {
  return calculationService.execute(formulaName, input);
}
