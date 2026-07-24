import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { AUTH_SESSION_COOKIE } from "@/features/auth/constants/session";
import { authService } from "@/features/auth/services/auth-service";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_SESSION_COOKIE)?.value ?? null;
  const session = await authService.refreshSession(token);

  return NextResponse.json({ session });
}
