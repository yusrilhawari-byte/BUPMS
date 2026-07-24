import type { Entity } from "@/lib/core/domain/entity";
import type { Identifier } from "@/lib/core/types/common";
import type { QueryOptions } from "@/lib/core/repository/query-options";

/**
 * Generic repository contract for CRUD persistence operations.
 */
export abstract class Repository<T extends Entity> {
  abstract findById(id: Identifier): T | null | Promise<T | null>;

  abstract findAll(options?: QueryOptions): T[] | Promise<T[]>;

  abstract create(entity: T): T | Promise<T>;

  abstract update(entity: T): T | Promise<T>;

  abstract delete(id: Identifier): void | Promise<void>;

  abstract exists(id: Identifier): boolean | Promise<boolean>;
}
