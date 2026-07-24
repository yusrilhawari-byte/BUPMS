import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import {
  PUBLIC_ROUTES,
  PROTECTED_ROUTE_RULES,
  AUTH_ROUTES,
} from "@/features/auth/constants/routes";
import type { AuthRoleId } from "@/features/auth/constants/roles";
import {
  hasAllPermissions,
  hasAnyPermission,
} from "@/features/auth/utils/permissions";
import {
  canAccessWithEffectivePermissions,
  isElevationAvailable,
} from "@/features/privilege-elevation/utils/effective-permissions";
import type { ElevationGrantPayload } from "@/features/privilege-elevation/types";

export function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.has(pathname);
}

export function isElevationRoute(pathname: string): boolean {
  return pathname === AUTH_ROUTES.elevation || pathname.startsWith(`${AUTH_ROUTES.elevation}/`);
}

export function getRoutePermissions(pathname: string): AuthPermissionCode[] {
  for (const rule of PROTECTED_ROUTE_RULES) {
    if (rule.pattern.test(pathname)) {
      return rule.permissions;
    }
  }
  return [];
}

export function canAccessRoute(
  pathname: string,
  roleId: AuthRoleId,
  isAuthenticated: boolean
): { allowed: boolean; reason?: "unauthenticated" | "forbidden" } {
  if (isPublicRoute(pathname)) {
    return { allowed: true };
  }

  if (!isAuthenticated) {
    return { allowed: false, reason: "unauthenticated" };
  }

  const required = getRoutePermissions(pathname);
  if (required.length === 0) {
    return { allowed: true };
  }

  const allowed = hasAnyPermission(roleId, required);
  return allowed ? { allowed: true } : { allowed: false, reason: "forbidden" };
}

export function canAccessRouteWithElevation(
  pathname: string,
  roleId: AuthRoleId,
  isAuthenticated: boolean,
  grant: ElevationGrantPayload | null,
  userId?: string,
  sessionId?: string
): {
  allowed: boolean;
  reason?: "unauthenticated" | "forbidden" | "elevation_required";
  permission?: AuthPermissionCode;
} {
  if (isPublicRoute(pathname) || isElevationRoute(pathname)) {
    return { allowed: true };
  }

  if (!isAuthenticated) {
    return { allowed: false, reason: "unauthenticated" };
  }

  const required = getRoutePermissions(pathname);
  if (required.length === 0) {
    return { allowed: true };
  }

  if (
    canAccessWithEffectivePermissions(roleId, grant, required, userId, sessionId)
  ) {
    return { allowed: true };
  }

  const permission = required[0];
  if (!permission || !isElevationAvailable(permission)) {
    return { allowed: false, reason: "forbidden" };
  }

  return { allowed: false, reason: "elevation_required", permission };
}

export function getRedirectForDenied(
  reason: "unauthenticated" | "forbidden",
  pathname: string
): string {
  const callback = encodeURIComponent(pathname);
  if (reason === "unauthenticated") {
    return `${AUTH_ROUTES.login}?callbackUrl=${callback}`;
  }
  return AUTH_ROUTES.forbidden;
}

export function getElevationRedirectUrl(
  permission: AuthPermissionCode,
  pathname: string
): string {
  const callback = encodeURIComponent(pathname);
  return `${AUTH_ROUTES.elevation}?permission=${encodeURIComponent(permission)}&callbackUrl=${callback}`;
}

export function requiresAuthentication(pathname: string): boolean {
  if (isPublicRoute(pathname)) return false;
  if (pathname.startsWith("/api/auth")) return false;
  if (pathname.startsWith("/api/privilege-elevation")) return false;
  if (pathname.startsWith("/_next")) return false;
  if (pathname.includes(".")) return false;
  return true;
}

export function routeRequiresAllPermissions(pathname: string): boolean {
  const rule = PROTECTED_ROUTE_RULES.find((entry) => entry.pattern.test(pathname));
  return rule?.requireAll ?? false;
}

export function checkRoutePermissions(
  pathname: string,
  roleId: AuthRoleId
): boolean {
  const required = getRoutePermissions(pathname);
  if (required.length === 0) return true;

  if (routeRequiresAllPermissions(pathname)) {
    return hasAllPermissions(roleId, required);
  }

  return hasAnyPermission(roleId, required);
}
