import { PERMISSION_CODES, ROLE_IDS } from "@/features/identity/constants/identity-config";
import type { PermissionRecord } from "@/features/identity/domain/permission";
import type { RoleRecord } from "@/features/identity/domain/role";
import type { UserRecord } from "@/features/identity/domain/user";
import { getIdentityStore } from "@/features/identity/repository/identity-store";
import { ROLE_PRIORITY } from "@/features/identity/constants/identity-config";

/**
 * Permission evaluation engine for identity authorization checks.
 */
export class PermissionEngine {
  private readonly store = getIdentityStore();

  hasPermission(userId: string, permissionCode: string): boolean {
    return this.getUserPermissions(userId).some((permission) => permission.code === permissionCode);
  }

  hasAnyPermission(userId: string, permissionCodes: string[]): boolean {
    const permissions = this.getUserPermissionCodes(userId);
    return permissionCodes.some((code) => permissions.has(code));
  }

  hasAllPermissions(userId: string, permissionCodes: string[]): boolean {
    const permissions = this.getUserPermissionCodes(userId);
    return permissionCodes.every((code) => permissions.has(code));
  }

  canAccessPlant(userId: string, plantId: string): boolean {
    const user = this.store.users.findById(userId);
    if (!user) return false;
    if (this.isAdministrator(user)) return true;
    return user.plantAccessIds.includes(plantId) || user.defaultPlantId === plantId;
  }

  canAccessArea(userId: string, areaId: string): boolean {
    const user = this.store.users.findById(userId);
    if (!user) return false;
    if (this.isAdministrator(user)) return true;
    return user.areaAccessIds.includes(areaId) || user.defaultAreaId === areaId;
  }

  canApprove(userId: string): boolean {
    return this.hasPermission(userId, PERMISSION_CODES.sessionApprove);
  }

  canEdit(userId: string): boolean {
    return this.hasAnyPermission(userId, [
      PERMISSION_CODES.sessionEdit,
      PERMISSION_CODES.assetEdit,
      PERMISSION_CODES.logsheetCreate,
    ]);
  }

  canDelete(userId: string): boolean {
    return this.hasAnyPermission(userId, [
      PERMISSION_CODES.assetDelete,
      PERMISSION_CODES.userManage,
    ]);
  }

  getUserPermissions(userId: string): PermissionRecord[] {
    const user = this.store.users.findById(userId);
    if (!user) return [];

    const permissionMap = new Map<string, PermissionRecord>();

    for (const roleId of user.roleIds) {
      const role = this.store.roles.findById(roleId);
      if (!role) continue;

      for (const permissionId of role.permissionIds) {
        const permission = this.store.permissions.findById(permissionId);
        if (permission) {
          permissionMap.set(permission.id, permission);
        }
      }
    }

    return Array.from(permissionMap.values()).sort((a, b) => a.code.localeCompare(b.code));
  }

  getPrimaryRole(userId: string): RoleRecord | null {
    const user = this.store.users.findById(userId);
    if (!user || user.roleIds.length === 0) return null;

    const sortedRoleIds = [...user.roleIds].sort(
      (a, b) => ROLE_PRIORITY.indexOf(a) - ROLE_PRIORITY.indexOf(b)
    );

    const primaryRoleId = sortedRoleIds.find((roleId) => ROLE_PRIORITY.includes(roleId));
    return this.store.roles.findById(primaryRoleId ?? user.roleIds[0]) ?? null;
  }

  isActive(userId: string): boolean {
    const user = this.store.users.findById(userId);
    return user?.status === "active";
  }

  private getUserPermissionCodes(userId: string): Set<string> {
    return new Set(this.getUserPermissions(userId).map((permission) => permission.code));
  }

  private isAdministrator(user: UserRecord): boolean {
    return user.roleIds.includes(ROLE_IDS.administrator);
  }
}

export const permissionEngine = new PermissionEngine();
