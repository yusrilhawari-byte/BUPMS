import { NextResponse } from "next/server";

import { authService } from "@/features/auth/services/auth-service";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      identifier?: string;
      password?: string;
      rememberMe?: boolean;
    };

    if (!body.identifier || !body.password) {
      return NextResponse.json({ error: "Credentials required." }, { status: 400 });
    }

    const result = await authService.login({
      identifier: body.identifier,
      password: body.password,
      rememberMe: body.rememberMe,
    });

    if (!result) {
      return NextResponse.json({ error: "Invalid username, email, or password." }, { status: 401 });
    }

    const response = NextResponse.json({ session: result.session });
    const cookieOptions = authService.getCookieOptions(result.session.rememberMe);

    response.cookies.set({
      ...cookieOptions,
      value: result.token,
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}
