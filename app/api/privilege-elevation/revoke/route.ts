import { NextResponse } from "next/server";

import { ELEVATION_GRANT_COOKIE } from "@/features/privilege-elevation/constants";

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.set({
    name: ELEVATION_GRANT_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
