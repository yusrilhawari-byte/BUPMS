import { Entity } from "@/lib/core/domain/entity";
import type { Identifier, Timestamp } from "@/lib/core/types/common";

/** Persisted permission record. */
export type PermissionRecord = {
  id: Identifier;
  code: string;
  description: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Permission domain entity. */
export class PermissionEntity extends Entity {
  readonly code: string;

  readonly description: string;

  constructor(record: PermissionRecord) {
    super(record.id, record.createdAt, record.updatedAt);
    this.code = record.code;
    this.description = record.description;
  }

  toRecord(): PermissionRecord {
    return {
      id: this.id,
      code: this.code,
      description: this.description,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromRecord(record: PermissionRecord): PermissionEntity {
    return new PermissionEntity(record);
  }
}

export type Permission = PermissionRecord;
