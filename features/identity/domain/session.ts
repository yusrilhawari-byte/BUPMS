import { Entity } from "@/lib/core/domain/entity";
import type { Identifier, Timestamp } from "@/lib/core/types/common";

/** Identity session lifecycle status. */
export type IdentitySessionStatus = "active" | "expired" | "signed-out";

/** Persisted identity session record. */
export type IdentitySessionRecord = {
  id: Identifier;
  userId: Identifier;
  activeRoleId: Identifier;
  activePlantId: Identifier;
  activeAreaId: Identifier;
  loginAt: Timestamp;
  logoutAt?: Timestamp;
  expiresAt: Timestamp;
  rememberMe: boolean;
  status: IdentitySessionStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Identity session domain entity. */
export class IdentitySessionEntity extends Entity {
  readonly userId: Identifier;

  readonly activeRoleId: Identifier;

  readonly activePlantId: Identifier;

  readonly activeAreaId: Identifier;

  readonly loginAt: Timestamp;

  readonly logoutAt?: Timestamp;

  readonly expiresAt: Timestamp;

  readonly rememberMe: boolean;

  readonly status: IdentitySessionStatus;

  constructor(record: IdentitySessionRecord) {
    super(record.id, record.createdAt, record.updatedAt);
    this.userId = record.userId;
    this.activeRoleId = record.activeRoleId;
    this.activePlantId = record.activePlantId;
    this.activeAreaId = record.activeAreaId;
    this.loginAt = record.loginAt;
    this.logoutAt = record.logoutAt;
    this.expiresAt = record.expiresAt;
    this.rememberMe = record.rememberMe;
    this.status = record.status;
  }

  toRecord(): IdentitySessionRecord {
    return {
      id: this.id,
      userId: this.userId,
      activeRoleId: this.activeRoleId,
      activePlantId: this.activePlantId,
      activeAreaId: this.activeAreaId,
      loginAt: this.loginAt,
      logoutAt: this.logoutAt,
      expiresAt: this.expiresAt,
      rememberMe: this.rememberMe,
      status: this.status,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromRecord(record: IdentitySessionRecord): IdentitySessionEntity {
    return new IdentitySessionEntity(record);
  }
}

export type IdentitySession = IdentitySessionRecord;
