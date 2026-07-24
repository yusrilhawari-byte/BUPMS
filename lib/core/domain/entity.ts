import type { Identifier, Timestamp } from "@/lib/core/types/common";

/**
 * Base entity contract shared by all BUPMS domain models.
 */
export abstract class Entity {
  readonly id: Identifier;

  readonly createdAt: Timestamp;

  readonly updatedAt: Timestamp;

  protected constructor(id: Identifier, createdAt: Timestamp, updatedAt: Timestamp) {
    this.id = id;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
