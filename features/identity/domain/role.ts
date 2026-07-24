import { Entity } from "@/lib/core/domain/entity";
import type { Identifier, Timestamp } from "@/lib/core/types/common";
import type { PermissionRecord } from "@/features/identity/domain/permission";

/** Persisted role record with hierarchy metadata. */
export type RoleRecord = {
  id: Identifier;
  name: string;
  description: string;
  permissionIds: Identifier[];
  parentRoleId: Identifier | null;
  hierarchyLevel: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Role domain entity with hierarchy support. */
export class RoleEntity extends Entity {
  readonly name: string;

  readonly description: string;

  readonly permissionIds: Identifier[];

  readonly parentRoleId: Identifier | null;

  readonly hierarchyLevel: number;

  constructor(record: RoleRecord) {
    super(record.id, record.createdAt, record.updatedAt);
    this.name = record.name;
    this.description = record.description;
    this.permissionIds = [...record.permissionIds];
    this.parentRoleId = record.parentRoleId;
    this.hierarchyLevel = record.hierarchyLevel;
  }

  toRecord(): RoleRecord {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      permissionIds: [...this.permissionIds],
      parentRoleId: this.parentRoleId,
      hierarchyLevel: this.hierarchyLevel,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromRecord(record: RoleRecord): RoleEntity {
    return new RoleEntity(record);
  }
}

export type Role = RoleRecord;

export type RoleWithPermissions = RoleRecord & {
  permissions: PermissionRecord[];
};
