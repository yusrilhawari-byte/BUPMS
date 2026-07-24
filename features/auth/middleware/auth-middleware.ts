import type { NextRequest } from "next/server";

import { AUTH_SESSION_COOKIE } from "@/features/auth/constants/session";
import {
  canAccessRouteWithElevation,
  getElevationRedirectUrl,
  getRedirectForDenied,
  requiresAuthentication,
} from "@/features/auth/guards/route-guard";
import { parseSessionToken } from "@/features/auth/utils/session-token";
import type { AuthRoleId } from "@/features/auth/constants/roles";
import { ELEVATION_GRANT_COOKIE } from "@/features/privilege-elevation/constants";
import { parseElevationGrantToken } from "@/features/privilege-elevation/utils/elevation-token";

export async function evaluateAuthRequest(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!requiresAuthentication(pathname)) {
    return { action: "allow" as const };
  }

  const token = request.cookies.get(AUTH_SESSION_COOKIE)?.value;
  const payload = await parseSessionToken(token);
  const isAuthenticated = !!payload;

  if (pathname === "/login" && isAuthenticated) {
    return { action: "redirect" as const, url: "/mission-control" };
  }

  const elevationToken = request.cookies.get(ELEVATION_GRANT_COOKIE)?.value;
  const grant = await parseElevationGrantToken(elevationToken);
  const roleId =
    (payload?.roleId as AuthRoleId | undefined) ?? ("auth-role-viewer" as AuthRoleId);

  const access = canAccessRouteWithElevation(
    pathname,
    roleId,
    isAuthenticated,
    grant,
    payload?.userId,
    payload?.sessionId
  );

  if (!access.allowed && access.reason === "elevation_required" && access.permission) {
    return {
      action: "redirect" as const,
      url: getElevationRedirectUrl(access.permission, pathname),
    };
  }

  if (!access.allowed && access.reason) {
    return {
      action: "redirect" as const,
      url: getRedirectForDenied(
        access.reason === "unauthenticated" ? "unauthenticated" : "forbidden",
        pathname
      ),
    };
  }

  return { action: "allow" as const };
}
