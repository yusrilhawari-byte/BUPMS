import type { SortDirection } from "@/lib/core/types/common";

/** Default page size for paginated queries. */
export const DEFAULT_PAGE_SIZE = 20;

/** Maximum allowed page size for paginated queries. */
export const MAX_PAGE_SIZE = 100;

/** Default sort field for list queries. */
export const DEFAULT_SORT = "updatedAt";

/** Default date display format token (used with {@link formatDate}). */
export const DEFAULT_DATE_FORMAT = "yyyy-MM-dd HH:mm:ss";

/** Default sort direction for list queries. */
export const DEFAULT_SORT_DIRECTION: SortDirection = "desc";

/** Prefix used by {@link generateId}. */
export const DEFAULT_ID_PREFIX = "bupms";
