import { Entity } from "@/lib/core/domain/entity";
import type { Identifier, Timestamp } from "@/lib/core/types/common";

/** Persisted plant record. */
export type PlantRecord = {
  id: Identifier;
  code: string;
  name: string;
  description: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Plant domain entity. */
export class PlantEntity extends Entity {
  readonly code: string;

  readonly name: string;

  readonly description: string;

  constructor(record: PlantRecord) {
    super(record.id, record.createdAt, record.updatedAt);
    this.code = record.code;
    this.name = record.name;
    this.description = record.description;
  }

  toRecord(): PlantRecord {
    return {
      id: this.id,
      code: this.code,
      name: this.name,
      description: this.description,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromRecord(record: PlantRecord): PlantEntity {
    return new PlantEntity(record);
  }
}

export type Plant = PlantRecord;
