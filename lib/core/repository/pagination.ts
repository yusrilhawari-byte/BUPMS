import { paginated } from "@/lib/core/application/paginated-result";
import type { PaginatedResult } from "@/lib/core/application/paginated-result";
import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from "@/lib/core/constants/defaults";

/** Pagination request contract. */
export type PageRequest = {
  page: number;
  pageSize: number;
};

/** Pagination response contract. */
export type PageResponse<T> = PaginatedResult<T>;

/** Normalizes page request values within platform limits. */
export function normalizePageRequest(
  request: Partial<PageRequest>,
  maxPageSize: number = MAX_PAGE_SIZE
): PageRequest {
  const page = Math.max(1, request.page ?? 1);
  const pageSize = Math.min(Math.max(1, request.pageSize ?? DEFAULT_PAGE_SIZE), maxPageSize);
  return { page, pageSize };
}

/** Paginates an in-memory collection. */
export function paginate<T>(items: T[], request: Partial<PageRequest>): PageResponse<T> {
  const normalized = normalizePageRequest(request);
  const start = (normalized.page - 1) * normalized.pageSize;
  const pagedItems = items.slice(start, start + normalized.pageSize);

  return paginated({
    items: pagedItems,
    page: normalized.page,
    pageSize: normalized.pageSize,
    totalItems: items.length,
  });
}

/** Applies limit/offset slicing to a collection. */
export function sliceByLimitOffset<T>(
  items: T[],
  limit?: number,
  offset?: number
): T[] {
  const safeOffset = Math.max(0, offset ?? 0);

  if (limit === undefined) {
    return items.slice(safeOffset);
  }

  return items.slice(safeOffset, safeOffset + Math.max(0, limit));
}
