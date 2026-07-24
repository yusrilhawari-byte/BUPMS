import { Entity } from "@/lib/core/domain/entity";
import type { Identifier, Timestamp } from "@/lib/core/types/common";

/** Persisted area record. */
export type AreaRecord = {
  id: Identifier;
  plantId: Identifier;
  code: string;
  name: string;
  description: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Area domain entity. */
export class AreaEntity extends Entity {
  readonly plantId: Identifier;

  readonly code: string;

  readonly name: string;

  readonly description: string;

  constructor(record: AreaRecord) {
    super(record.id, record.createdAt, record.updatedAt);
    this.plantId = record.plantId;
    this.code = record.code;
    this.name = record.name;
    this.description = record.description;
  }

  toRecord(): AreaRecord {
    return {
      id: this.id,
      plantId: this.plantId,
      code: this.code,
      name: this.name,
      description: this.description,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromRecord(record: AreaRecord): AreaEntity {
    return new AreaEntity(record);
  }
}

export type Area = AreaRecord;
