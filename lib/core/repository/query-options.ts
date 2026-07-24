import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_SORT,
  DEFAULT_SORT_DIRECTION,
} from "@/lib/core/constants/defaults";
import type { SortDirection } from "@/lib/core/types/common";

/**
 * Standard list query options for repositories and services.
 */
export type QueryOptions = {
  page?: number;
  pageSize?: number;
  search?: string;
  sortBy?: string;
  sortDirection?: SortDirection;
};

/**
 * Normalizes partial query options into a complete query object.
 */
export function normalizeQueryOptions(options?: QueryOptions): Required<QueryOptions> {
  return {
    page: options?.page ?? 1,
    pageSize: options?.pageSize ?? DEFAULT_PAGE_SIZE,
    search: options?.search ?? "",
    sortBy: options?.sortBy ?? DEFAULT_SORT,
    sortDirection: options?.sortDirection ?? DEFAULT_SORT_DIRECTION,
  };
}

/**
 * Clamps page size to platform limits.
 */
export function clampPageSize(pageSize: number, maxPageSize: number): number {
  return Math.min(Math.max(1, pageSize), maxPageSize);
}
