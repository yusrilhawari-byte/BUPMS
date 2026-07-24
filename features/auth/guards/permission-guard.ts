import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import type { AuthRoleId } from "@/features/auth/constants/roles";
import {
  hasPermission,
  hasRole as checkRole,
} from "@/features/auth/utils/permissions";

export function assertAuthenticated(isAuthenticated: boolean): void {
  if (!isAuthenticated) {
    throw new Error("Authentication required.");
  }
}

export function assertPermission(
  roleId: AuthRoleId,
  permission: AuthPermissionCode
): void {
  if (!hasPermission(roleId, permission)) {
    throw new Error(`Missing permission: ${permission}`);
  }
}

export function assertRole(userRoleId: AuthRoleId, requiredRoleId: AuthRoleId): void {
  if (!checkRole(userRoleId, requiredRoleId)) {
    throw new Error(`Missing role: ${requiredRoleId}`);
  }
}

export function permissionGuard(
  roleId: AuthRoleId | null,
  permission: AuthPermissionCode
): boolean {
  if (!roleId) return false;
  return hasPermission(roleId, permission);
}

export function roleGuard(
  roleId: AuthRoleId | null,
  requiredRoleId: AuthRoleId
): boolean {
  if (!roleId) return false;
  return checkRole(roleId, requiredRoleId);
}
