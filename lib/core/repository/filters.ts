/** Supported filter operators for repository queries. */
export type FilterOperator =
  | "equals"
  | "contains"
  | "startsWith"
  | "endsWith"
  | "in"
  | "notIn"
  | "between";

/** Declarative filter condition for a single field. */
export type FilterCondition<T> = {
  field: keyof T;
  operator: FilterOperator;
  value: unknown;
  valueTo?: unknown;
};

function toComparableString(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value).toLowerCase();
}

/** Evaluates a single filter condition against an item. */
export function matchesFilter<T extends Record<string, unknown>>(
  item: T,
  condition: FilterCondition<T>
): boolean {
  const fieldValue = item[condition.field as string];
  const left = toComparableString(fieldValue);
  const right = toComparableString(condition.value);

  switch (condition.operator) {
    case "equals":
      return fieldValue === condition.value;
    case "contains":
      return left.includes(right);
    case "startsWith":
      return left.startsWith(right);
    case "endsWith":
      return left.endsWith(right);
    case "in": {
      const values = Array.isArray(condition.value) ? condition.value : [condition.value];
      return values.some((entry) => entry === fieldValue);
    }
    case "notIn": {
      const values = Array.isArray(condition.value) ? condition.value : [condition.value];
      return !values.some((entry) => entry === fieldValue);
    }
    case "between": {
      if (typeof fieldValue !== "number" || typeof condition.value !== "number") {
        return false;
      }
      const max =
        typeof condition.valueTo === "number" ? condition.valueTo : Number(condition.valueTo);
      return fieldValue >= condition.value && fieldValue <= max;
    }
    default:
      return false;
  }
}

/** Applies all filter conditions to a collection. */
export function applyFilters<T extends Record<string, unknown>>(
  items: T[],
  conditions: FilterCondition<T>[]
): T[] {
  if (conditions.length === 0) return items;
  return items.filter((item) => conditions.every((condition) => matchesFilter(item, condition)));
}

export function equals<T>(field: keyof T, value: unknown): FilterCondition<T> {
  return { field, operator: "equals", value };
}

export function contains<T>(field: keyof T, value: string): FilterCondition<T> {
  return { field, operator: "contains", value };
}

export function startsWith<T>(field: keyof T, value: string): FilterCondition<T> {
  return { field, operator: "startsWith", value };
}

export function endsWith<T>(field: keyof T, value: string): FilterCondition<T> {
  return { field, operator: "endsWith", value };
}

export function isIn<T>(field: keyof T, values: unknown[]): FilterCondition<T> {
  return { field, operator: "in", value: values };
}

export function notIn<T>(field: keyof T, values: unknown[]): FilterCondition<T> {
  return { field, operator: "notIn", value: values };
}

export function between<T>(field: keyof T, from: number, to: number): FilterCondition<T> {
  return { field, operator: "between", value: from, valueTo: to };
}

/** Applies a free-text search across selected fields. */
export function applySearch<T extends Record<string, unknown>>(
  items: T[],
  search: string,
  fields: (keyof T)[]
): T[] {
  const term = search.trim().toLowerCase();
  if (!term || fields.length === 0) return items;

  return items.filter((item) =>
    fields.some((field) => toComparableString(item[field as string]).includes(term))
  );
}
