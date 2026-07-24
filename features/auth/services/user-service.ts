import { authRoleToIdentityRoleIds } from "@/features/auth/builders/auth-user-builder";
import { buildAuthUser } from "@/features/auth/builders/auth-user-builder";
import type { AuthRoleId } from "@/features/auth/constants/roles";
import type { CreateUserFormValues } from "@/features/auth/types";
import { validateUser } from "@/features/auth/validators";
import { identityService } from "@/features/identity/services/identity-service";
import type { UserListFilter } from "@/features/identity/types";
import { getIdentityStore } from "@/features/identity/repository/identity-store";

export class UserService {
  listUsers(filter?: UserListFilter) {
    return identityService.listUsers(filter).map((user) => buildAuthUser(user));
  }

  getUser(userId: string) {
    const user = identityService.getById(userId);
    return user ? buildAuthUser(user) : null;
  }

  createUser(input: CreateUserFormValues, actorId?: string) {
    const validation = validateUser({
      employeeId: input.employeeId,
      username: input.username,
      fullName: input.fullName,
      email: input.email,
      password: input.password,
      roleId: input.roleId,
      departmentId: input.departmentId,
      plantId: input.plantId,
      areaId: input.areaId,
      shiftId: input.shiftId,
      status: input.status,
    });

    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const roleIds = authRoleToIdentityRoleIds(input.roleId as AuthRoleId);
    const created = identityService.createUser(
      {
        employeeId: input.employeeId,
        username: input.username,
        fullName: input.fullName,
        email: input.email,
        password: input.password,
        roleIds,
        departmentId: input.departmentId,
        defaultPlantId: input.plantId,
        defaultAreaId: input.areaId,
        defaultShiftId: input.shiftId,
        status: input.status,
        plantAccessIds: [input.plantId],
        areaAccessIds: [input.areaId],
      },
      actorId
    );

    return buildAuthUser(created);
  }

  updateUser(
    userId: string,
    input: Partial<CreateUserFormValues>,
    actorId?: string
  ) {
    const roleIds = input.roleId
      ? authRoleToIdentityRoleIds(input.roleId as AuthRoleId)
      : undefined;

    const updated = identityService.updateUser(
      {
        userId,
        employeeId: input.employeeId,
        username: input.username,
        fullName: input.fullName,
        email: input.email,
        status: input.status,
        departmentId: input.departmentId,
        defaultPlantId: input.plantId,
        defaultAreaId: input.areaId,
        defaultShiftId: input.shiftId,
        roleIds,
        plantAccessIds: input.plantId ? [input.plantId] : undefined,
        areaAccessIds: input.areaId ? [input.areaId] : undefined,
      },
      actorId
    );

    return buildAuthUser(updated);
  }

  deleteUser(userId: string, actorId?: string) {
    return this.disableUser(userId, actorId);
  }

  disableUser(userId: string, actorId?: string) {
    const updated = identityService.deactivateUser(userId, actorId);
    return buildAuthUser(updated);
  }

  enableUser(userId: string, actorId?: string) {
    const updated = identityService.activateUser({ userId }, actorId);
    return buildAuthUser(updated);
  }

  resetPassword(userId: string, newPassword: string, actorId?: string) {
    const store = getIdentityStore();
    const user = store.users.findById(userId);
    if (!user) throw new Error("User not found.");

    store.users.update({
      ...user,
      password: newPassword,
      updatedAt: new Date().toISOString(),
    });
    store.persist();

    return buildAuthUser(store.users.findById(userId)!);
  }

  assignRole(userId: string, roleId: AuthRoleId, actorId?: string) {
    const identityRoleId = authRoleToIdentityRoleIds(roleId)[0];
    const updated = identityService.assignRole({ userId, roleId: identityRoleId }, actorId);
    return buildAuthUser(updated);
  }

  assignPlant(userId: string, plantId: string, actorId?: string) {
    const updated = identityService.changePlant({ userId, plantId }, actorId);
    return buildAuthUser(updated);
  }

  assignArea(userId: string, areaId: string) {
    const store = getIdentityStore();
    const user = store.users.findById(userId);
    if (!user) throw new Error("User not found.");

    const areaAccessIds = user.areaAccessIds.includes(areaId)
      ? user.areaAccessIds
      : [...user.areaAccessIds, areaId];

    const updated = identityService.updateUser({
      userId,
      defaultAreaId: areaId,
      areaAccessIds,
    });

    return buildAuthUser(updated);
  }

  getReferenceData() {
    return {
      roles: identityService.getAllRoles(),
      plants: identityService.getAllPlants(),
      areas: identityService.getAllAreas(),
      shifts: identityService.getAllShifts(),
      departments: identityService.getAllDepartments(),
    };
  }
}

export const userService = new UserService();
