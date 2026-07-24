import type { ConditionOperator } from "@/features/engineering-rule/types/rule.types";

/** Evaluates a single condition operator against actual and expected values. */
export function evaluateOperator(
  operator: ConditionOperator,
  actual: unknown,
  expected?: unknown,
  expectedTo?: unknown
): boolean {
  switch (operator) {
    case "EXISTS":
      return actual !== undefined && actual !== null;

    case "EQUAL":
      return actual === expected;

    case "NOT_EQUAL":
      return actual !== expected;

    case "GREATER_THAN":
      return typeof actual === "number" && typeof expected === "number" && actual > expected;

    case "GREATER_EQUAL":
      return typeof actual === "number" && typeof expected === "number" && actual >= expected;

    case "LESS_THAN":
      return typeof actual === "number" && typeof expected === "number" && actual < expected;

    case "LESS_EQUAL":
      return typeof actual === "number" && typeof expected === "number" && actual <= expected;

    case "BETWEEN":
      return (
        typeof actual === "number" &&
        typeof expected === "number" &&
        typeof expectedTo === "number" &&
        actual >= expected &&
        actual <= expectedTo
      );

    case "IN":
      return Array.isArray(expected) && expected.includes(actual);

    case "NOT_IN":
      return Array.isArray(expected) && !expected.includes(actual);

    default:
      return false;
  }
}

/** Formats a condition for human-readable trigger reason. */
export function formatConditionReason(
  field: string,
  operator: ConditionOperator,
  actual: unknown,
  expected?: unknown
): string {
  return `${field} ${operator} ${JSON.stringify(expected)} (actual: ${JSON.stringify(actual)})`;
}
