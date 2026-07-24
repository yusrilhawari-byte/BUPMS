import { applySorting, type SortField } from "@/lib/core/repository/sorting";

/**
 * Lightweight in-memory collection wrapper with common operations.
 */
export class Collection<T> {
  private readonly items: T[];

  constructor(items: T[] = []) {
    this.items = [...items];
  }

  map<U>(mapper: (item: T, index: number) => U): Collection<U> {
    return new Collection(this.items.map(mapper));
  }

  filter(predicate: (item: T, index: number) => boolean): Collection<T> {
    return new Collection(this.items.filter(predicate));
  }

  groupBy<K extends string | number>(keySelector: (item: T) => K): Map<K, T[]> {
    const groups = new Map<K, T[]>();

    for (const item of this.items) {
      const key = keySelector(item);
      const group = groups.get(key) ?? [];
      group.push(item);
      groups.set(key, group);
    }

    return groups;
  }

  sort(compareFn: (left: T, right: T) => number): Collection<T> {
    return new Collection([...this.items].sort(compareFn));
  }

  sortByFields(fields: SortField<T & Record<string, unknown>>[]): Collection<T> {
    return new Collection(
      applySorting(this.items as Array<T & Record<string, unknown>>, fields) as T[]
    );
  }

  first(): T | undefined {
    return this.items[0];
  }

  last(): T | undefined {
    return this.items[this.items.length - 1];
  }

  count(): number {
    return this.items.length;
  }

  toArray(): T[] {
    return [...this.items];
  }
}

/** Creates a collection from an array. */
export function collection<T>(items: T[]): Collection<T> {
  return new Collection(items);
}
