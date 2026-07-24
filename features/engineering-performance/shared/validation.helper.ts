import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";

/** Validates performance engine input. */
export function validatePerformanceInput(
  results: CalculationResult[]
): ValidationResult {
  if (!Array.isArray(results)) {
    return {
      valid: false,
      errors: [{ field: "results", message: "Results must be an array." }],
    };
  }

  if (results.length === 0) {
    return {
      valid: false,
      errors: [{ field: "results", message: "At least one CalculationResult is required." }],
    };
  }

  const validator = createValidator<{ count: number }>();
  validator.required("count").number("count").min("count", 1);

  return validator.validate({ count: results.length });
}

/** Validates each CalculationResult has required fields. */
export function validateCalculationResults(
  results: CalculationResult[]
): ValidationResult {
  const errors: { field: string; message: string }[] = [];

  results.forEach((result, index) => {
    if (typeof result.value !== "number") {
      errors.push({ field: `results[${index}].value`, message: "Value must be a number." });
    }
    if (!result.formulaName) {
      errors.push({ field: `results[${index}].formulaName`, message: "Formula name is required." });
    }
    if (!result.status) {
      errors.push({ field: `results[${index}].status`, message: "Status is required." });
    }
  });

  return { valid: errors.length === 0, errors };
}

export { createValidator, type ValidationResult };
