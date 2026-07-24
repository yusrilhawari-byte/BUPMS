import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { AUTH_SESSION_COOKIE } from "@/features/auth/constants/session";
import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import type { AuthRoleId } from "@/features/auth/constants/roles";
import { parseSessionToken } from "@/features/auth/utils/session-token";
import { ELEVATION_GRANT_COOKIE } from "@/features/privilege-elevation/constants";
import { privilegeElevationService } from "@/features/privilege-elevation/services/privilege-elevation-service";
import { getElevationGrantCookieOptions } from "@/features/privilege-elevation/utils/elevation-token";

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get(AUTH_SESSION_COOKIE)?.value;
    const sessionPayload = await parseSessionToken(sessionToken);

    if (!sessionPayload) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const body = (await request.json()) as {
      permission?: AuthPermissionCode;
      identifier?: string;
      password?: string;
      callbackUrl?: string | null;
    };

    if (!body.permission || !body.identifier || !body.password) {
      return NextResponse.json({ error: "Elevation credentials required." }, { status: 400 });
    }

    const result = await privilegeElevationService.authenticateAndElevate({
      permission: body.permission,
      identifier: body.identifier,
      password: body.password,
      baseUserId: sessionPayload.userId,
      baseSessionId: sessionPayload.sessionId,
      callbackUrl: body.callbackUrl ?? null,
    });

    if (!result.success) {
      const status =
        result.reason === "invalid_credentials"
          ? 401
          : result.reason === "unavailable"
            ? 403
            : 403;
      return NextResponse.json({ error: result.error, reason: result.reason }, { status });
    }

    const status = await privilegeElevationService.getStatus(
      result.token,
      sessionPayload.userId,
      sessionPayload.sessionId,
      sessionPayload.roleId as AuthRoleId
    );

    const response = NextResponse.json({
      grant: result.grant,
      elevator: {
        fullName: result.grant.elevatorName,
        roleId: result.grant.elevatorRoleId,
      },
      effectivePermissions: status.effectivePermissions,
    });

    const cookieOptions = getElevationGrantCookieOptions();
    response.cookies.set({
      ...cookieOptions,
      value: result.token,
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Elevation failed." }, { status: 500 });
  }
}
