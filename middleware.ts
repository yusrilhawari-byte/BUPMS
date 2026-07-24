import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { evaluateAuthRequest } from "@/features/auth/middleware";

export async function middleware(request: NextRequest) {
  const result = await evaluateAuthRequest(request);

  if (result.action === "redirect") {
    return NextResponse.redirect(new URL(result.url, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|avatars|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
