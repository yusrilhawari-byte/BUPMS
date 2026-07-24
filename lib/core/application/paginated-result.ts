/**
 * Paginated list response contract.
 */
export type PaginatedResult<T> = {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
};

type PaginatedInput<T> = {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
};

/**
 * Builds a {@link PaginatedResult} with derived pagination metadata.
 */
export function paginated<T>(input: PaginatedInput<T>): PaginatedResult<T> {
  const totalPages = input.pageSize > 0 ? Math.ceil(input.totalItems / input.pageSize) : 0;

  return {
    items: input.items,
    page: input.page,
    pageSize: input.pageSize,
    totalItems: input.totalItems,
    totalPages,
    hasNext: input.page < totalPages,
    hasPrevious: input.page > 1,
  };
}

/**
 * Applies pagination to an in-memory collection.
 */
export function paginateArray<T>(
  items: T[],
  page: number,
  pageSize: number
): PaginatedResult<T> {
  const safePage = Math.max(1, page);
  const safePageSize = Math.max(1, pageSize);
  const start = (safePage - 1) * safePageSize;
  const pagedItems = items.slice(start, start + safePageSize);

  return paginated({
    items: pagedItems,
    page: safePage,
    pageSize: safePageSize,
    totalItems: items.length,
  });
}
