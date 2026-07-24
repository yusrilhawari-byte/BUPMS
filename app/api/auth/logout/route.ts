import { NextResponse } from "next/server";

import { AUTH_SESSION_COOKIE } from "@/features/auth/constants/session";
import { authService } from "@/features/auth/services/auth-service";

export async function POST() {
  await authService.logout();

  const response = NextResponse.json({ success: true });
  response.cookies.set({
    name: AUTH_SESSION_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
