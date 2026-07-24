export {
  ok,
  fail,
  isOk,
  isFail,
  type Result,
  type SuccessResult,
  type FailureResult,
} from "@/lib/core/application/result";

export {
  paginated,
  paginateArray,
  type PaginatedResult,
} from "@/lib/core/application/paginated-result";

export { BaseUseCase } from "@/lib/core/application/base-usecase";

export {
  CreateUseCase,
  UpdateUseCase,
  DeleteUseCase,
  LoadUseCase,
  ListUseCase,
  FindOneUseCase,
} from "@/lib/core/application/crud-usecase";

export { Entity } from "@/lib/core/domain/entity";
export { ValueObject } from "@/lib/core/domain/value-object";
export { DomainError } from "@/lib/core/domain/domain-error";
export { DomainEvent } from "@/lib/core/domain/domain-event";

export {
  EventDispatcher,
  EventPublisher,
  MemoryEventBus,
  memoryEventBus,
  type DomainEventHandler,
} from "@/lib/core/domain/domain-events";

export {
  Validator,
  createValidator,
  validationToDomainError,
  type ValidationIssue,
  type ValidationResult,
} from "@/lib/core/domain/validator";

export { Repository } from "@/lib/core/repository/repository";

export {
  BaseRepository,
  QueryBuilder,
  query,
  executeQuery,
  executePaginatedQuery,
  type Identifiable,
  type QueryRequest,
} from "@/lib/core/repository/base-repository";

export { MemoryRepository } from "@/lib/core/repository/memory-repository";

export {
  normalizeQueryOptions,
  clampPageSize,
  type QueryOptions,
} from "@/lib/core/repository/query-options";

export {
  Specification,
  createSpecification,
  applySpecification,
  type ISpecification,
} from "@/lib/core/repository/specification";

export {
  equals,
  contains,
  startsWith,
  endsWith,
  isIn,
  notIn,
  between,
  applyFilters,
  applySearch,
  matchesFilter,
  type FilterOperator,
  type FilterCondition,
} from "@/lib/core/repository/filters";

export {
  applySorting,
  asc,
  desc,
  type SortOrder,
  type SortField,
} from "@/lib/core/repository/sorting";

export {
  paginate,
  normalizePageRequest,
  sliceByLimitOffset,
  type PageRequest,
  type PageResponse,
} from "@/lib/core/repository/pagination";

export { Collection, collection } from "@/lib/core/repository/collection";

export { createAuditEvent, type AuditEvent } from "@/lib/core/audit/audit-event";

export type {
  Nullable,
  Optional,
  Dictionary,
  Identifier,
  Timestamp,
  SortDirection,
} from "@/lib/core/types/common";

export { generateId } from "@/lib/core/utils/id";
export { formatDate, parseDate, parseDateToTimestamp } from "@/lib/core/utils/date";

export {
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  DEFAULT_SORT,
  DEFAULT_DATE_FORMAT,
  DEFAULT_SORT_DIRECTION,
  DEFAULT_ID_PREFIX,
} from "@/lib/core/constants/defaults";
