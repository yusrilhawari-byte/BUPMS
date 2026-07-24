import { Entity } from "@/lib/core/domain/entity";
import type { Identifier, Timestamp } from "@/lib/core/types/common";

/** Persisted shift record. */
export type ShiftRecord = {
  id: Identifier;
  plantId: Identifier;
  code: string;
  name: string;
  description: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Shift domain entity. */
export class ShiftEntity extends Entity {
  readonly plantId: Identifier;

  readonly code: string;

  readonly name: string;

  readonly description: string;

  constructor(record: ShiftRecord) {
    super(record.id, record.createdAt, record.updatedAt);
    this.plantId = record.plantId;
    this.code = record.code;
    this.name = record.name;
    this.description = record.description;
  }

  toRecord(): ShiftRecord {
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

  static fromRecord(record: ShiftRecord): ShiftEntity {
    return new ShiftEntity(record);
  }
}

export type Shift = ShiftRecord;
