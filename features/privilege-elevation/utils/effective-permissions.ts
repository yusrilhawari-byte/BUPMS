import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import { PROTECTED_ROUTE_RULES } from "@/features/auth/constants/routes";
import {
  AUTH_ROLE_IDS,
  AUTH_ROLE_NAMES,
  type AuthRoleId,
} from "@/features/auth/constants/roles";
import {
  getRolePermissions,
  hasPermission,
} from "@/features/auth/utils/permissions";
import type { ElevationGrantPayload } from "@/features/privilege-elevation/types";

export function getPermissionForPath(pathname: string): AuthPermissionCode | null {
  for (const rule of PROTECTED_ROUTE_RULES) {
    if (rule.pattern.test(pathname)) {
      return rule.permissions[0] ?? null;
    }
  }
  return null;
}

export function getPermissionForHref(href: string): AuthPermissionCode | null {
  const path = href.split("?")[0] ?? href;
  if (!path.startsWith("/")) return null;
  return getPermissionForPath(path);
}

export function mergePermissions(
  base: AuthPermissionCode[],
  granted: AuthPermissionCode[]
): AuthPermissionCode[] {
  return [...new Set([...base, ...granted])];
}

export function getEffectivePermissions(
  roleId: AuthRoleId,
  grant: ElevationGrantPayload | null
): AuthPermissionCode[] {
  const base = getRolePermissions(roleId);
  if (!grant) return base;
  return mergePermissions(base, grant.grantedPermissions);
}

export function isGrantBoundToSession(
  grant: ElevationGrantPayload,
  userId: string,
  sessionId: string
): boolean {
  return grant.baseUserId === userId && grant.baseSessionId === sessionId;
}

export function resolveActiveGrant(
  grant: ElevationGrantPayload | null,
  userId: string,
  sessionId: string
): ElevationGrantPayload | null {
  if (!grant) return null;
  if (!isGrantBoundToSession(grant, userId, sessionId)) return null;
  if (grant.expiresAt <= Date.now()) return null;
  return grant;
}

export function hasEffectivePermission(
  roleId: AuthRoleId,
  grant: ElevationGrantPayload | null,
  permission: AuthPermissionCode,
  userId?: string,
  sessionId?: string
): boolean {
  const activeGrant =
    userId && sessionId ? resolveActiveGrant(grant, userId, sessionId) : grant;
  const effective = getEffectivePermissions(roleId, activeGrant);
  return effective.includes(permission);
}

export function canAccessWithEffectivePermissions(
  roleId: AuthRoleId,
  grant: ElevationGrantPayload | null,
  required: AuthPermissionCode[],
  userId?: string,
  sessionId?: string
): boolean {
  if (required.length === 0) return true;
  const activeGrant =
    userId && sessionId ? resolveActiveGrant(grant, userId, sessionId) : grant;
  const effective = getEffectivePermissions(roleId, activeGrant);
  return required.some((code) => effective.includes(code));
}

export function isElevationAvailable(permission: AuthPermissionCode): boolean {
  return (Object.values(AUTH_ROLE_IDS) as AuthRoleId[]).some((roleId) =>
    hasPermission(roleId, permission)
  );
}

export function getEligibleElevatorRoleLabels(permission: AuthPermissionCode): string[] {
  return (Object.values(AUTH_ROLE_IDS) as AuthRoleId[])
    .filter((roleId) => hasPermission(roleId, permission))
    .map((roleId) => AUTH_ROLE_NAMES[roleId]);
}
