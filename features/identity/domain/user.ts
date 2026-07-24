import { Entity } from "@/lib/core/domain/entity";
import type { Identifier, Timestamp } from "@/lib/core/types/common";
import type { UserStatus } from "@/features/identity/types";

/** Persisted user record. */
export type UserRecord = {
  id: Identifier;
  employeeId: string;
  username: string;
  fullName: string;
  email: string;
  status: UserStatus;
  defaultPlantId: Identifier;
  defaultAreaId: Identifier;
  defaultShiftId: Identifier;
  departmentId: Identifier;
  plantAccessIds: Identifier[];
  areaAccessIds: Identifier[];
  roleIds: Identifier[];
  password: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** User domain entity. */
export class UserEntity extends Entity {
  readonly employeeId: string;

  readonly username: string;

  readonly fullName: string;

  readonly email: string;

  readonly status: UserStatus;

  readonly defaultPlantId: Identifier;

  readonly defaultAreaId: Identifier;

  readonly defaultShiftId: Identifier;

  readonly departmentId: Identifier;

  readonly plantAccessIds: Identifier[];

  readonly areaAccessIds: Identifier[];

  readonly roleIds: Identifier[];

  readonly password: string;

  constructor(record: UserRecord) {
    super(record.id, record.createdAt, record.updatedAt);
    this.employeeId = record.employeeId;
    this.username = record.username;
    this.fullName = record.fullName;
    this.email = record.email;
    this.status = record.status;
    this.defaultPlantId = record.defaultPlantId;
    this.defaultAreaId = record.defaultAreaId;
    this.defaultShiftId = record.defaultShiftId;
    this.departmentId = record.departmentId;
    this.plantAccessIds = [...record.plantAccessIds];
    this.areaAccessIds = [...record.areaAccessIds];
    this.roleIds = [...record.roleIds];
    this.password = record.password;
  }

  toRecord(): UserRecord {
    return {
      id: this.id,
      employeeId: this.employeeId,
      username: this.username,
      fullName: this.fullName,
      email: this.email,
      status: this.status,
      defaultPlantId: this.defaultPlantId,
      defaultAreaId: this.defaultAreaId,
      defaultShiftId: this.defaultShiftId,
      departmentId: this.departmentId,
      plantAccessIds: [...this.plantAccessIds],
      areaAccessIds: [...this.areaAccessIds],
      roleIds: [...this.roleIds],
      password: this.password,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromRecord(record: UserRecord): UserEntity {
    return new UserEntity(record);
  }
}

/** Backward-compatible user type alias. */
export type User = UserRecord;

/** Legacy shift label retained for existing integrations. */
export type UserLegacyShift = {
  defaultShift: string;
};
