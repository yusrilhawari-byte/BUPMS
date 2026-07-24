import type { PaginatedResult } from "@/lib/core/application/paginated-result";
import { applyFilters, applySearch } from "@/lib/core/repository/filters";
import type { FilterCondition } from "@/lib/core/repository/filters";
import { paginate, sliceByLimitOffset } from "@/lib/core/repository/pagination";
import { applySorting, type SortField } from "@/lib/core/repository/sorting";
import type { ISpecification } from "@/lib/core/repository/specification";
import type { Identifier } from "@/lib/core/types/common";

/** Minimum contract for persistable records. */
export type Identifiable = {
  id: Identifier;
};

/** Declarative repository query request. */
export type QueryRequest<T> = {
  search?: string;
  searchFields?: (keyof T)[];
  where?: FilterCondition<T>[];
  orderBy?: SortField<T>[];
  page?: number;
  pageSize?: number;
  limit?: number;
  offset?: number;
  specification?: ISpecification<T>;
};

/**
 * Fluent query builder for repository operations.
 */
export class QueryBuilder<T> {
  private request: QueryRequest<T> = {};

  search(term: string, fields: (keyof T)[]): this {
    this.request.search = term;
    this.request.searchFields = fields;
    return this;
  }

  where(condition: FilterCondition<T>): this {
    this.request.where = [...(this.request.where ?? []), condition];
    return this;
  }

  orderBy(...fields: SortField<T>[]): this {
    this.request.orderBy = fields;
    return this;
  }

  page(page: number, pageSize: number): this {
    this.request.page = page;
    this.request.pageSize = pageSize;
    return this;
  }

  limit(limit: number): this {
    this.request.limit = limit;
    return this;
  }

  offset(offset: number): this {
    this.request.offset = offset;
    return this;
  }

  specification(specification: ISpecification<T>): this {
    this.request.specification = specification;
    return this;
  }

  build(): QueryRequest<T> {
    return { ...this.request };
  }
}

/** Creates a new query builder instance. */
export function query<T>(): QueryBuilder<T> {
  return new QueryBuilder<T>();
}

/**
 * Generic repository contract with query support.
 */
export abstract class BaseRepository<T extends Identifiable> {
  abstract findById(id: Identifier): T | null | Promise<T | null>;

  abstract findAll(): T[] | Promise<T[]>;

  abstract findOne(request: QueryRequest<T>): T | null | Promise<T | null>;

  abstract create(entity: T): T | Promise<T>;

  abstract update(entity: T): T | Promise<T>;

  abstract delete(id: Identifier): void | Promise<void>;

  abstract exists(id: Identifier): boolean | Promise<boolean>;

  abstract count(request?: QueryRequest<T>): number | Promise<number>;

  abstract query(request: QueryRequest<T>): PaginatedResult<T> | Promise<PaginatedResult<T>>;
}

/** Applies query steps to an in-memory collection. */
export function executeQuery<T extends Record<string, unknown>>(
  items: T[],
  request: QueryRequest<T>
): T[] {
  let result = [...items];

  if (request.specification) {
    result = result.filter((item) => request.specification!.isSatisfiedBy(item));
  }

  if (request.where && request.where.length > 0) {
    result = applyFilters(result, request.where);
  }

  if (request.search && request.searchFields && request.searchFields.length > 0) {
    result = applySearch(result, request.search, request.searchFields);
  }

  if (request.orderBy && request.orderBy.length > 0) {
    result = applySorting(result, request.orderBy);
  }

  if (request.limit !== undefined || request.offset !== undefined) {
    result = sliceByLimitOffset(result, request.limit, request.offset);
  }

  return result;
}

/** Executes a paginated query against an in-memory collection. */
export function executePaginatedQuery<T extends Record<string, unknown>>(
  items: T[],
  request: QueryRequest<T>
): PaginatedResult<T> {
  const filtered = executeQuery(items, {
    ...request,
    limit: undefined,
    offset: undefined,
    page: undefined,
    pageSize: undefined,
  });

  if (request.page !== undefined || request.pageSize !== undefined) {
    return paginate(filtered, {
      page: request.page,
      pageSize: request.pageSize,
    });
  }

  if (request.limit !== undefined || request.offset !== undefined) {
    const sliced = sliceByLimitOffset(filtered, request.limit, request.offset);
    return paginate(sliced, { page: 1, pageSize: sliced.length || 1 });
  }

  return paginate(filtered, { page: 1, pageSize: filtered.length || 1 });
}
