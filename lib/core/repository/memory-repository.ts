import type { PaginatedResult } from "@/lib/core/application/paginated-result";
import {
  BaseRepository,
  executePaginatedQuery,
  executeQuery,
  type Identifiable,
  type QueryRequest,
} from "@/lib/core/repository/base-repository";
import type { Identifier } from "@/lib/core/types/common";

/**
 * In-memory repository backed by a generic Map.
 * Intended as the base for mock repositories across BUPMS engines.
 */
export class MemoryRepository<T extends Identifiable & Record<string, unknown>>
  extends BaseRepository<T>
{
  protected readonly store = new Map<Identifier, T>();

  constructor(initialItems: T[] = []) {
    super();
    initialItems.forEach((item) => this.store.set(item.id, item));
  }

  findById(id: Identifier): T | null {
    return this.store.get(id) ?? null;
  }

  findAll(): T[] {
    return Array.from(this.store.values());
  }

  findOne(request: QueryRequest<T>): T | null {
    const results = executeQuery(this.findAll(), request);
    return results[0] ?? null;
  }

  create(entity: T): T {
    if (this.store.has(entity.id)) {
      throw new Error(`Entity with id "${entity.id}" already exists.`);
    }

    this.store.set(entity.id, entity);
    return entity;
  }

  update(entity: T): T {
    if (!this.store.has(entity.id)) {
      throw new Error(`Entity with id "${entity.id}" not found.`);
    }

    this.store.set(entity.id, entity);
    return entity;
  }

  delete(id: Identifier): void {
    this.store.delete(id);
  }

  exists(id: Identifier): boolean {
    return this.store.has(id);
  }

  count(request?: QueryRequest<T>): number {
    if (!request) {
      return this.store.size;
    }

    return executeQuery(this.findAll(), request).length;
  }

  query(request: QueryRequest<T>): PaginatedResult<T> {
    return executePaginatedQuery(this.findAll(), request);
  }

  /** Replaces all stored items (useful for seeding). */
  seed(items: T[]): void {
    this.store.clear();
    items.forEach((item) => this.store.set(item.id, item));
  }

  /** Returns a snapshot of all stored items. */
  snapshot(): T[] {
    return this.findAll();
  }
}
