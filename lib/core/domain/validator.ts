import { DomainError } from "@/lib/core/domain/domain-error";

/** Single field validation error. */
export type ValidationIssue = {
  field: string;
  message: string;
};

/** Validation outcome. */
export type ValidationResult = {
  valid: boolean;
  errors: ValidationIssue[];
};

type ValidationRule<T> = {
  field: keyof T;
  validate: (value: unknown, data: T) => boolean;
  message: string;
};

function isEmpty(value: unknown): boolean {
  return value === null || value === undefined || value === "";
}

/**
 * Generic validator for request and entity validation.
 */
export class Validator<T extends Record<string, unknown>> {
  private readonly rules: ValidationRule<T>[] = [];

  required(field: keyof T, message = "Field is required."): this {
    this.rules.push({
      field,
      message,
      validate: (value) => !isEmpty(value),
    });
    return this;
  }

  min(field: keyof T, minimum: number, message?: string): this {
    this.rules.push({
      field,
      message: message ?? `Must be at least ${minimum}.`,
      validate: (value) => typeof value === "number" && value >= minimum,
    });
    return this;
  }

  max(field: keyof T, maximum: number, message?: string): this {
    this.rules.push({
      field,
      message: message ?? `Must be at most ${maximum}.`,
      validate: (value) => typeof value === "number" && value <= maximum,
    });
    return this;
  }

  email(field: keyof T, message = "Invalid email address."): this {
    this.rules.push({
      field,
      message,
      validate: (value) =>
        typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    });
    return this;
  }

  number(field: keyof T, message = "Must be a number."): this {
    this.rules.push({
      field,
      message,
      validate: (value) => typeof value === "number" && !Number.isNaN(value),
    });
    return this;
  }

  string(field: keyof T, message = "Must be a string."): this {
    this.rules.push({
      field,
      message,
      validate: (value) => typeof value === "string",
    });
    return this;
  }

  custom(
    field: keyof T,
    validate: (value: unknown, data: T) => boolean,
    message: string
  ): this {
    this.rules.push({ field, validate, message });
    return this;
  }

  validate(data: T): ValidationResult {
    const errors: ValidationIssue[] = [];

    for (const rule of this.rules) {
      const value = data[rule.field];
      if (!rule.validate(value, data)) {
        errors.push({
          field: String(rule.field),
          message: rule.message,
        });
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}

/** Creates a validator instance. */
export function createValidator<T extends Record<string, unknown>>(): Validator<T> {
  return new Validator<T>();
}

/** Converts validation errors into a domain error. */
export function validationToDomainError(result: ValidationResult): DomainError {
  const message = result.errors.map((error) => `${error.field}: ${error.message}`).join("; ");
  return new DomainError("VALIDATION_ERROR", message, {
    errors: result.errors,
  });
}
