import {
  AUTH_ROLE_IDS,
  AUTH_ROLE_NAMES,
  AUTH_ROLE_PRIORITY,
  AUTH_ROLE_TO_IDENTITY,
  type AuthRoleId,
} from "@/features/auth/constants/roles";
import {
  AUTH_PERMISSIONS,
  ROLE_PERMISSION_MATRIX,
  type AuthPermissionCode,
} from "@/features/auth/constants/permissions";
import { ROLE_IDS } from "@/features/identity/constants/identity-config";

const IDENTITY_TO_AUTH_ROLE: Record<string, AuthRoleId> = {
  [ROLE_IDS.administrator]: AUTH_ROLE_IDS.administrator,
  [ROLE_IDS.engineeringManager]: AUTH_ROLE_IDS.engineeringManager,
  [ROLE_IDS.engineeringSupervisor]: AUTH_ROLE_IDS.supervisor,
  [ROLE_IDS.operator]: AUTH_ROLE_IDS.operator,
  [ROLE_IDS.guest]: AUTH_ROLE_IDS.viewer,
};

export function resolveAuthRoleId(identityRoleIds: string[]): AuthRoleId {
  for (const roleId of AUTH_ROLE_PRIORITY) {
    const identityRoleId = AUTH_ROLE_TO_IDENTITY[roleId];
    if (identityRoleIds.includes(identityRoleId)) {
      return roleId;
    }
  }

  const first = identityRoleIds[0];
  return first ? (IDENTITY_TO_AUTH_ROLE[first] ?? AUTH_ROLE_IDS.viewer) : AUTH_ROLE_IDS.viewer;
}

export function getRoleName(roleId: AuthRoleId): string {
  return AUTH_ROLE_NAMES[roleId];
}

export function getRolePermissions(roleId: AuthRoleId): AuthPermissionCode[] {
  return ROLE_PERMISSION_MATRIX[roleId] ?? [];
}

export function hasPermission(
  roleId: AuthRoleId,
  permission: AuthPermissionCode
): boolean {
  return getRolePermissions(roleId).includes(permission);
}

export function hasAnyPermission(
  roleId: AuthRoleId,
  permissions: AuthPermissionCode[]
): boolean {
  const granted = new Set(getRolePermissions(roleId));
  return permissions.some((code) => granted.has(code));
}

export function hasAllPermissions(
  roleId: AuthRoleId,
  permissions: AuthPermissionCode[]
): boolean {
  const granted = new Set(getRolePermissions(roleId));
  return permissions.every((code) => granted.has(code));
}

export function hasRole(userRoleId: AuthRoleId, targetRoleId: AuthRoleId): boolean {
  return userRoleId === targetRoleId;
}

export function canManageUsers(roleId: AuthRoleId): boolean {
  return hasPermission(roleId, AUTH_PERMISSIONS.userCreate);
}

export function identityRoleIdForAuthRole(roleId: AuthRoleId): string {
  return AUTH_ROLE_TO_IDENTITY[roleId];
}

export function allAuthRoles(): Array<{ id: AuthRoleId; name: string }> {
  return AUTH_ROLE_PRIORITY.map((id) => ({ id, name: AUTH_ROLE_NAMES[id] }));
}
