import type { AuthSession } from "@/features/auth/types";
import {
  AUTH_REMEMBER_ME_MAX_AGE_SECONDS,
  AUTH_SESSION_COOKIE,
  AUTH_SESSION_MAX_AGE_SECONDS,
} from "@/features/auth/constants/session";

export type SessionTokenPayload = {
  sessionId: string;
  userId: string;
  roleId: string;
  permissions: string[];
  expiresAt: number;
  rememberMe: boolean;
};

const DEV_SECRET = "bupms-dev-auth-secret-v1";

function getSecret(): string {
  return process.env.AUTH_SECRET ?? DEV_SECRET;
}

function toBase64Url(value: string): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(value, "utf-8").toString("base64url");
  }
  return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(value, "base64url").toString("utf-8");
  }
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  return atob(padded);
}

async function signPayload(payload: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  const bytes = new Uint8Array(signature);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  if (typeof Buffer !== "undefined") {
    return Buffer.from(binary, "binary").toString("base64url");
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function verifySignature(payload: string, signature: string): Promise<boolean> {
  const expected = await signPayload(payload);
  return expected === signature;
}

export async function createSessionToken(
  payload: SessionTokenPayload
): Promise<string> {
  const body = toBase64Url(JSON.stringify(payload));
  const signature = await signPayload(body);
  return `${body}.${signature}`;
}

export async function parseSessionToken(
  token: string | undefined | null
): Promise<SessionTokenPayload | null> {
  if (!token) return null;

  const [body, signature] = token.split(".");
  if (!body || !signature) return null;

  const valid = await verifySignature(body, signature);
  if (!valid) return null;

  try {
    const payload = JSON.parse(fromBase64Url(body)) as SessionTokenPayload;
    if (payload.expiresAt <= Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function sessionToTokenPayload(session: AuthSession): SessionTokenPayload {
  return {
    sessionId: session.id,
    userId: session.userId,
    roleId: session.user.roleId,
    permissions: session.user.permissions,
    expiresAt: new Date(session.expiresAt).getTime(),
    rememberMe: session.rememberMe,
  };
}

export function getSessionCookieOptions(rememberMe: boolean) {
  const maxAge = rememberMe
    ? AUTH_REMEMBER_ME_MAX_AGE_SECONDS
    : AUTH_SESSION_MAX_AGE_SECONDS;

  return {
    name: AUTH_SESSION_COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}

export function getSessionExpiry(rememberMe: boolean): string {
  const maxAgeMs =
    (rememberMe ? AUTH_REMEMBER_ME_MAX_AGE_SECONDS : AUTH_SESSION_MAX_AGE_SECONDS) *
    1000;
  return new Date(Date.now() + maxAgeMs).toISOString();
}
