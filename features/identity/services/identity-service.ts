import {
  DEFAULT_AREA_ID,
  DEFAULT_DEPARTMENT_ID,
  DEFAULT_PLANT_ID,
  DEFAULT_ROLE_ID,
  DEFAULT_SHIFT_ID,
  DEFAULT_USER_STATUS,
  SYSTEM_ACTOR_ID,
} from "@/features/identity/constants/identity-config";
import {
  DepartmentChangedEvent,
  PlantChangedEvent,
  RoleAssignedEvent,
  RoleRemovedEvent,
  UserActivatedEvent,
  UserCreatedEvent,
  UserDeactivatedEvent,
  UserUpdatedEvent,
} from "@/features/identity/domain/identity-events";
import type { PermissionRecord } from "@/features/identity/domain/permission";
import type { RoleRecord } from "@/features/identity/domain/role";
import type { UserRecord } from "@/features/identity/domain/user";
import { getIdentityStore } from "@/features/identity/repository/identity-store";
import { resolveShiftId, sanitizeUserForPublic, toLegacyUser } from "@/features/identity/seeds/identity-seed";
import { identityAuditService } from "@/features/identity/services/identity-audit-service";
import { permissionEngine } from "@/features/identity/services/permission-engine";
import type {
  ActivateUserInput,
  AssignRoleInput,
  ChangeDepartmentInput,
  ChangePlantInput,
  CreateUserInput,
  RemoveRoleInput,
  UpdateUserInput,
  UserListFilter,
  UserListSort,
} from "@/features/identity/types";
import {
  isUserActive,
  isValidEmail,
  normalizeUsername,
} from "@/features/identity/utils/identity-utils";
import { createValidator } from "@/lib/core/domain/validator";
import { generateId } from "@/lib/core/utils/id";

/**
 * Identity user management service backed by Core SDK repositories.
 */
export class IdentityService {
  private readonly store = getIdentityStore();

  listUsers(filter?: UserListFilter, sort: UserListSort = "updated-desc"): UserRecord[] {
    let users = this.store.users.findAll().map((user) => toLegacyUser(user));

    if (filter?.status && filter.status !== "all") {
      users = users.filter((user) => user.status === filter.status);
    }
    if (filter?.roleId) {
      users = users.filter((user) => user.roleIds.includes(filter.roleId!));
    }
    if (filter?.query) {
      const q = filter.query.toLowerCase();
      users = users.filter(
        (user) =>
          user.fullName.toLowerCase().includes(q) ||
          user.username.toLowerCase().includes(q) ||
          user.email.toLowerCase().includes(q) ||
          user.employeeId.toLowerCase().includes(q)
      );
    }

    users.sort((a, b) => {
      switch (sort) {
        case "updated-asc":
          return a.updatedAt.localeCompare(b.updatedAt);
        case "name-asc":
          return a.fullName.localeCompare(b.fullName);
        case "name-desc":
          return b.fullName.localeCompare(a.fullName);
        case "updated-desc":
        default:
          return b.updatedAt.localeCompare(a.updatedAt);
      }
    });

    return users;
  }

  getById(userId: string): UserRecord | null {
    const user = this.store.users.findById(userId);
    return user ? toLegacyUser(user) : null;
  }

  findByUsername(username: string): UserRecord | null {
    const normalized = normalizeUsername(username);
    const user = this.store.users
      .findAll()
      .find((entry) => entry.username.toLowerCase() === normalized);
    return user ? toLegacyUser(user) : null;
  }

  createUser(input: CreateUserInput, actorId: string = SYSTEM_ACTOR_ID): UserRecord {
    this.validateCreateInput(input);

    const username = normalizeUsername(input.username);
    if (this.findByUsername(username)) {
      throw new Error(`Username "${username}" already exists.`);
    }

    const now = new Date().toISOString();
    const user: UserRecord = {
      id: generateId("user"),
      employeeId: input.employeeId.trim(),
      username,
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      status: input.status ?? DEFAULT_USER_STATUS,
      defaultPlantId: input.defaultPlantId || DEFAULT_PLANT_ID,
      defaultAreaId: input.defaultAreaId || DEFAULT_AREA_ID,
      defaultShiftId: input.defaultShiftId ?? resolveShiftId(input.defaultShift, DEFAULT_SHIFT_ID),
      departmentId: input.departmentId ?? DEFAULT_DEPARTMENT_ID,
      plantAccessIds: input.plantAccessIds ?? [input.defaultPlantId || DEFAULT_PLANT_ID],
      areaAccessIds: input.areaAccessIds ?? [input.defaultAreaId || DEFAULT_AREA_ID],
      roleIds: input.roleIds.length > 0 ? input.roleIds : [DEFAULT_ROLE_ID],
      password: input.password ?? "password123",
      createdAt: now,
      updatedAt: now,
    };

    this.validateRoleIds(user.roleIds);
    this.store.users.create(user);
    this.store.persist();

    identityAuditService.publish(new UserCreatedEvent(user.id, actorId));

    return toLegacyUser(user);
  }

  updateUser(input: UpdateUserInput, actorId: string = SYSTEM_ACTOR_ID): UserRecord {
    const existing = this.store.users.findById(input.userId);
    if (!existing) {
      throw new Error(`User ${input.userId} not found.`);
    }

    if (input.username) {
      const username = normalizeUsername(input.username);
      const conflict = this.store.users
        .findAll()
        .find((entry) => entry.username.toLowerCase() === username && entry.id !== existing.id);
      if (conflict) {
        throw new Error(`Username "${username}" already exists.`);
      }
    }

    if (input.email && !isValidEmail(input.email)) {
      throw new Error("Invalid email address.");
    }

    if (input.roleIds) {
      this.validateRoleIds(input.roleIds);
    }

    const updated: UserRecord = {
      ...existing,
      employeeId: input.employeeId?.trim() ?? existing.employeeId,
      username: input.username ? normalizeUsername(input.username) : existing.username,
      fullName: input.fullName?.trim() ?? existing.fullName,
      email: input.email?.trim().toLowerCase() ?? existing.email,
      status: input.status ?? existing.status,
      defaultPlantId: input.defaultPlantId ?? existing.defaultPlantId,
      defaultAreaId: input.defaultAreaId ?? existing.defaultAreaId,
      defaultShiftId:
        input.defaultShiftId ??
        (input.defaultShift ? resolveShiftId(input.defaultShift, existing.defaultShiftId) : existing.defaultShiftId),
      departmentId: input.departmentId ?? existing.departmentId,
      plantAccessIds: input.plantAccessIds ?? existing.plantAccessIds,
      areaAccessIds: input.areaAccessIds ?? existing.areaAccessIds,
      roleIds: input.roleIds ?? existing.roleIds,
      updatedAt: new Date().toISOString(),
    };

    this.store.users.update(updated);
    this.store.persist();
    identityAuditService.publish(new UserUpdatedEvent(updated.id, actorId));

    return toLegacyUser(updated);
  }

  deactivateUser(userId: string, actorId: string = SYSTEM_ACTOR_ID): UserRecord {
    const existing = this.store.users.findById(userId);
    if (!existing) throw new Error(`User ${userId} not found.`);
    if (existing.status === "deactivated") throw new Error("User is already deactivated.");

    const updated: UserRecord = {
      ...existing,
      status: "deactivated",
      updatedAt: new Date().toISOString(),
    };

    this.store.users.update(updated);
    this.store.persist();
    identityAuditService.publish(new UserDeactivatedEvent(userId, actorId));

    return toLegacyUser(updated);
  }

  activateUser(input: ActivateUserInput, actorId: string = SYSTEM_ACTOR_ID): UserRecord {
    const existing = this.store.users.findById(input.userId);
    if (!existing) throw new Error(`User ${input.userId} not found.`);

    const updated: UserRecord = {
      ...existing,
      status: "active",
      updatedAt: new Date().toISOString(),
    };

    this.store.users.update(updated);
    this.store.persist();
    identityAuditService.publish(new UserActivatedEvent(input.userId, actorId));

    return toLegacyUser(updated);
  }

  assignRole(input: AssignRoleInput, actorId: string = SYSTEM_ACTOR_ID): UserRecord {
    const user = this.store.users.findById(input.userId);
    if (!user) throw new Error(`User ${input.userId} not found.`);

    const role = this.store.roles.findById(input.roleId);
    if (!role) throw new Error(`Role ${input.roleId} not found.`);

    if (user.roleIds.includes(input.roleId)) {
      return toLegacyUser(user);
    }

    const updated: UserRecord = {
      ...user,
      roleIds: [...user.roleIds, input.roleId],
      updatedAt: new Date().toISOString(),
    };

    this.store.users.update(updated);
    this.store.persist();
    identityAuditService.publish(new RoleAssignedEvent(user.id, input.roleId, actorId));

    return toLegacyUser(updated);
  }

  removeRole(input: RemoveRoleInput, actorId: string = SYSTEM_ACTOR_ID): UserRecord {
    const user = this.store.users.findById(input.userId);
    if (!user) throw new Error(`User ${input.userId} not found.`);

    if (!user.roleIds.includes(input.roleId)) {
      return toLegacyUser(user);
    }

    const nextRoleIds = user.roleIds.filter((id) => id !== input.roleId);
    if (nextRoleIds.length === 0) {
      throw new Error("User must retain at least one role.");
    }

    const updated: UserRecord = {
      ...user,
      roleIds: nextRoleIds,
      updatedAt: new Date().toISOString(),
    };

    this.store.users.update(updated);
    this.store.persist();
    identityAuditService.publish(new RoleRemovedEvent(user.id, input.roleId, actorId));

    return toLegacyUser(updated);
  }

  changePlant(input: ChangePlantInput, actorId: string = SYSTEM_ACTOR_ID): UserRecord {
    const user = this.store.users.findById(input.userId);
    if (!user) throw new Error(`User ${input.userId} not found.`);

    const plant = this.store.plants.findById(input.plantId);
    if (!plant) throw new Error(`Plant ${input.plantId} not found.`);

    const plantAccessIds = user.plantAccessIds.includes(input.plantId)
      ? user.plantAccessIds
      : [...user.plantAccessIds, input.plantId];

    const updated: UserRecord = {
      ...user,
      defaultPlantId: input.plantId,
      plantAccessIds,
      updatedAt: new Date().toISOString(),
    };

    this.store.users.update(updated);
    this.store.persist();
    identityAuditService.publish(new PlantChangedEvent(user.id, input.plantId, actorId));

    return toLegacyUser(updated);
  }

  changeDepartment(input: ChangeDepartmentInput, actorId: string = SYSTEM_ACTOR_ID): UserRecord {
    const user = this.store.users.findById(input.userId);
    if (!user) throw new Error(`User ${input.userId} not found.`);

    const department = this.store.departments.findById(input.departmentId);
    if (!department) throw new Error(`Department ${input.departmentId} not found.`);

    const updated: UserRecord = {
      ...user,
      departmentId: input.departmentId,
      updatedAt: new Date().toISOString(),
    };

    this.store.users.update(updated);
    this.store.persist();
    identityAuditService.publish(new DepartmentChangedEvent(user.id, input.departmentId, actorId));

    return toLegacyUser(updated);
  }

  assignRoleById(userId: string, roleId: string): UserRecord {
    return this.assignRole({ userId, roleId });
  }

  removeRoleById(userId: string, roleId: string): UserRecord {
    return this.removeRole({ userId, roleId });
  }

  hasPermission(userId: string, permissionCode: string): boolean {
    return permissionEngine.hasPermission(userId, permissionCode);
  }

  isActive(userId: string): boolean {
    return permissionEngine.isActive(userId);
  }

  getPrimaryRole(userId: string): RoleRecord | null {
    return permissionEngine.getPrimaryRole(userId);
  }

  getUserPermissions(userId: string): PermissionRecord[] {
    return permissionEngine.getUserPermissions(userId);
  }

  getAllRoles(): RoleRecord[] {
    return this.store.roles.findAll();
  }

  getAllPermissions(): PermissionRecord[] {
    return this.store.permissions.findAll();
  }

  getAllPlants() {
    return this.store.plants.findAll();
  }

  getAllAreas() {
    return this.store.areas.findAll();
  }

  getAllShifts() {
    return this.store.shifts.findAll();
  }

  getAllDepartments() {
    return this.store.departments.findAll();
  }

  private validateCreateInput(input: CreateUserInput): void {
    const validator = createValidator<Record<string, unknown>>()
      .required("employeeId")
      .required("username")
      .required("fullName")
      .required("email")
      .email("email")
      .string("username");

    const result = validator.validate(input as Record<string, unknown>);
    if (!result.valid) {
      throw new Error(result.errors.map((error) => error.message).join("; "));
    }
  }

  private validateRoleIds(roleIds: string[]): void {
    for (const roleId of roleIds) {
      if (!this.store.roles.findById(roleId)) {
        throw new Error(`Role ${roleId} not found.`);
      }
    }
  }
}

export const identityService = new IdentityService();

export function createEmptyUser(
  input: Omit<UserRecord, "id" | "createdAt" | "updatedAt">
): UserRecord {
  const now = new Date().toISOString();
  return {
    ...input,
    id: generateId("user"),
    createdAt: now,
    updatedAt: now,
  };
}

export { sanitizeUserForPublic };
