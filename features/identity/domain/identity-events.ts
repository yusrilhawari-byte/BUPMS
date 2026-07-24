import { DomainEvent } from "@/lib/core/domain/domain-event";
import type { Identifier } from "@/lib/core/types/common";

/** Base identity domain event. */
export abstract class IdentityDomainEvent extends DomainEvent {
  readonly actorId: Identifier;

  protected constructor(
    aggregateId: Identifier,
    eventName: string,
    actorId: Identifier
  ) {
    super(aggregateId, eventName);
    this.actorId = actorId;
  }
}

export class UserCreatedEvent extends IdentityDomainEvent {
  constructor(userId: Identifier, actorId: Identifier) {
    super(userId, "identity.user.created", actorId);
  }
}

export class UserUpdatedEvent extends IdentityDomainEvent {
  constructor(userId: Identifier, actorId: Identifier) {
    super(userId, "identity.user.updated", actorId);
  }
}

export class UserDeactivatedEvent extends IdentityDomainEvent {
  constructor(userId: Identifier, actorId: Identifier) {
    super(userId, "identity.user.deactivated", actorId);
  }
}

export class UserActivatedEvent extends IdentityDomainEvent {
  constructor(userId: Identifier, actorId: Identifier) {
    super(userId, "identity.user.activated", actorId);
  }
}

export class RoleAssignedEvent extends IdentityDomainEvent {
  readonly roleId: Identifier;

  constructor(userId: Identifier, roleId: Identifier, actorId: Identifier) {
    super(userId, "identity.user.role-assigned", actorId);
    this.roleId = roleId;
  }
}

export class RoleRemovedEvent extends IdentityDomainEvent {
  readonly roleId: Identifier;

  constructor(userId: Identifier, roleId: Identifier, actorId: Identifier) {
    super(userId, "identity.user.role-removed", actorId);
    this.roleId = roleId;
  }
}

export class PlantChangedEvent extends IdentityDomainEvent {
  readonly plantId: Identifier;

  constructor(userId: Identifier, plantId: Identifier, actorId: Identifier) {
    super(userId, "identity.user.plant-changed", actorId);
    this.plantId = plantId;
  }
}

export class DepartmentChangedEvent extends IdentityDomainEvent {
  readonly departmentId: Identifier;

  constructor(userId: Identifier, departmentId: Identifier, actorId: Identifier) {
    super(userId, "identity.user.department-changed", actorId);
    this.departmentId = departmentId;
  }
}

export class UserSignedInEvent extends IdentityDomainEvent {
  readonly sessionId: Identifier;

  constructor(userId: Identifier, sessionId: Identifier) {
    super(userId, "identity.session.signed-in", userId);
    this.sessionId = sessionId;
  }
}

export class UserSignedOutEvent extends IdentityDomainEvent {
  readonly sessionId: Identifier;

  constructor(userId: Identifier, sessionId: Identifier) {
    super(userId, "identity.session.signed-out", userId);
    this.sessionId = sessionId;
  }
}

export class SessionRefreshedEvent extends IdentityDomainEvent {
  readonly sessionId: Identifier;

  constructor(userId: Identifier, sessionId: Identifier) {
    super(userId, "identity.session.refreshed", userId);
    this.sessionId = sessionId;
  }
}
