import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { AUTH_SESSION_COOKIE } from "@/features/auth/constants/session";
import type { AuthRoleId } from "@/features/auth/constants/roles";
import { parseSessionToken } from "@/features/auth/utils/session-token";
import { ELEVATION_GRANT_COOKIE } from "@/features/privilege-elevation/constants";
import { privilegeElevationService } from "@/features/privilege-elevation/services/privilege-elevation-service";

export async function GET() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(AUTH_SESSION_COOKIE)?.value;
  const sessionPayload = await parseSessionToken(sessionToken);

  if (!sessionPayload) {
    return NextResponse.json({
      grant: null,
      effectivePermissions: [],
    });
  }

  const elevationToken = cookieStore.get(ELEVATION_GRANT_COOKIE)?.value;
  const status = await privilegeElevationService.getStatus(
    elevationToken,
    sessionPayload.userId,
    sessionPayload.sessionId,
    sessionPayload.roleId as AuthRoleId
  );

  return NextResponse.json(status);
}
