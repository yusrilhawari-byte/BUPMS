import type { ListQuery, PaginatedList } from "@/features/master-data/types";
import { DEFAULT_PAGE_SIZE } from "@/features/master-data/constants";
import type { QueryRequest } from "@/lib/core/repository/base-repository";
import { query } from "@/lib/core/repository/base-repository";
import type { Identifiable } from "@/lib/core/repository/base-repository";
import type { MemoryRepository } from "@/lib/core/repository/memory-repository";

export function applyListQuery<T extends Identifiable & Record<string, unknown>>(
  repository: MemoryRepository<T>,
  listQuery: ListQuery,
  searchFields: (keyof T)[]
): PaginatedList<T> {
  const page = listQuery.page ?? 1;
  const pageSize = listQuery.pageSize ?? DEFAULT_PAGE_SIZE;

  let builder = query<T>().page(page, pageSize);

  if (listQuery.search) {
    builder = builder.search(listQuery.search, searchFields);
  }

  if (listQuery.status && listQuery.status !== "all") {
    builder = builder.where({
      field: "status" as keyof T,
      operator: "equals",
      value: listQuery.status as T[keyof T],
    });
  }

  const request = builder.build() as QueryRequest<T>;
  const result = repository.query(request);

  return {
    items: result.items,
    total: result.totalItems,
    page: result.page,
    pageSize: result.pageSize,
    totalPages: result.totalPages,
  };
}

export function nowIso(): string {
  return new Date().toISOString();
}

export function isDuplicateCode<T extends { code: string; id: string }>(
  items: T[],
  code: string,
  excludeId?: string
): boolean {
  const normalized = code.trim().toUpperCase();
  return items.some(
    (item) => item.code.toUpperCase() === normalized && item.id !== excludeId
  );
}

export function isDuplicateTag(
  tagNumbers: string[],
  tagNumber: string,
  excludeId?: string,
  allRecords?: Array<{ id: string; tagNumber: string }>
): boolean {
  const normalized = tagNumber.trim().toUpperCase();
  if (allRecords) {
    return allRecords.some(
      (record) =>
        record.tagNumber.toUpperCase() === normalized && record.id !== excludeId
    );
  }
  return tagNumbers.some((tag) => tag.toUpperCase() === normalized);
}
