import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type {
  CalculationResult,
  FormulaModule,
} from "@/features/engineering-calculation/types/calculation.types";
import { roundTo } from "@/features/engineering-calculation/shared/rounding.helper";

/**
 * Creates a stateless formula executor from a formula module definition.
 * Pipeline: Input → Validation → Calculation → Interpretation → CalculationResult
 */
export function createFormulaExecutor<TInput extends Record<string, unknown>>(
  module: FormulaModule<TInput>
): (input: TInput) => Result<CalculationResult> {
  return (input: TInput) => {
    const validation = module.validate(input);

    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Validation failed.");
    }

    const rawValue = module.calculate(input);
    const value = roundTo(rawValue, 4);
    const interpretation = module.interpret(value, input);

    const result: CalculationResult = {
      value,
      unit: module.unit,
      status: interpretation.status,
      rating: interpretation.rating,
      interpretation: interpretation.interpretation,
      formulaName: module.name,
      reference: module.reference,
      timestamp: new Date().toISOString(),
      metadata: {
        category: module.category,
        input,
      },
    };

    return ok(result, `${module.name} calculated successfully.`);
  };
}
