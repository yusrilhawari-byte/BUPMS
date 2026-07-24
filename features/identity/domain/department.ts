import { Entity } from "@/lib/core/domain/entity";
import type { Identifier, Timestamp } from "@/lib/core/types/common";

/** Persisted department record. */
export type DepartmentRecord = {
  id: Identifier;
  code: string;
  name: string;
  description: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Department domain entity. */
export class DepartmentEntity extends Entity {
  readonly code: string;

  readonly name: string;

  readonly description: string;

  constructor(record: DepartmentRecord) {
    super(record.id, record.createdAt, record.updatedAt);
    this.code = record.code;
    this.name = record.name;
    this.description = record.description;
  }

  toRecord(): DepartmentRecord {
    return {
      id: this.id,
      code: this.code,
      name: this.name,
      description: this.description,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromRecord(record: DepartmentRecord): DepartmentEntity {
    return new DepartmentEntity(record);
  }
}

export type Department = DepartmentRecord;
