/** Primitive identifier type used across BUPMS entities. */
export type Identifier = string;

/** ISO-8601 timestamp string. */
export type Timestamp = string;

/** Allows `T | null`. */
export type Nullable<T> = T | null;

/** Allows `T | undefined`. */
export type Optional<T> = T | undefined;

/** String-keyed record. */
export type Dictionary<T> = Record<string, T>;

/** Sort direction for list queries. */
export type SortDirection = "asc" | "desc";
