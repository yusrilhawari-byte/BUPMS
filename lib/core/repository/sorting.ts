/** Sort direction for repository queries. */
export type SortOrder = "ASC" | "DESC";

/** Single sort field definition. */
export type SortField<T> = {
  field: keyof T;
  direction: SortOrder;
};

function compareValues(left: unknown, right: unknown): number {
  if (left === right) return 0;
  if (left === null || left === undefined) return -1;
  if (right === null || right === undefined) return 1;

  if (typeof left === "number" && typeof right === "number") {
    return left - right;
  }

  return String(left).localeCompare(String(right));
}

/** Applies multi-column sorting to a collection. */
export function applySorting<T extends Record<string, unknown>>(
  items: T[],
  sortFields: SortField<T>[]
): T[] {
  if (sortFields.length === 0) return items;

  return [...items].sort((left, right) => {
    for (const sortField of sortFields) {
      const direction = sortField.direction === "ASC" ? 1 : -1;
      const result = compareValues(
        left[sortField.field as string],
        right[sortField.field as string]
      );

      if (result !== 0) {
        return result * direction;
      }
    }

    return 0;
  });
}

export function asc<T>(field: keyof T): SortField<T> {
  return { field, direction: "ASC" };
}

export function desc<T>(field: keyof T): SortField<T> {
  return { field, direction: "DESC" };
}
