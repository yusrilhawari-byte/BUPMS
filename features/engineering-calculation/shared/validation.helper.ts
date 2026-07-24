import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";

export { createValidator, type ValidationResult };

/** Validates that all listed fields are positive numbers. */
export function validatePositiveFields<T extends Record<string, unknown>>(
  input: T,
  fields: (keyof T)[]
): ValidationResult {
  const validator = createValidator<T>();

  for (const field of fields) {
    validator
      .required(field)
      .number(field)
      .min(field, 0, `${String(field)} must be zero or positive.`);
  }

  return validator.validate(input);
}

/** Validates that all listed fields are required numbers (can be negative). */
export function validateRequiredNumbers<T extends Record<string, unknown>>(
  input: T,
  fields: (keyof T)[]
): ValidationResult {
  const validator = createValidator<T>();

  for (const field of fields) {
    validator.required(field).number(field);
  }

  return validator.validate(input);
}

/** Validates that denominator is non-zero. */
export function validateNonZeroDenominator(
  value: number,
  fieldName: string
): ValidationResult {
  if (value === 0) {
    return {
      valid: false,
      errors: [{ field: fieldName, message: `${fieldName} must not be zero.` }],
    };
  }

  return { valid: true, errors: [] };
}

/** Merges multiple validation results. */
export function mergeValidationResults(...results: ValidationResult[]): ValidationResult {
  const errors = results.flatMap((result) => result.errors);
  return { valid: errors.length === 0, errors };
}
