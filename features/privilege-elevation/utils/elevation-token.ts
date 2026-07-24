import {
  ELEVATION_GRANT_COOKIE,
  ELEVATION_TTL_SECONDS,
} from "@/features/privilege-elevation/constants";
import type { ElevationGrantPayload } from "@/features/privilege-elevation/types";

const DEV_SECRET = "bupms-dev-elevation-secret-v1";

function getSecret(): string {
  return process.env.ELEVATION_SECRET ?? process.env.AUTH_SECRET ?? DEV_SECRET;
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

export async function createElevationGrantToken(
  payload: ElevationGrantPayload
): Promise<string> {
  const body = toBase64Url(JSON.stringify(payload));
  const signature = await signPayload(body);
  return `${body}.${signature}`;
}

export async function parseElevationGrantToken(
  token: string | undefined | null
): Promise<ElevationGrantPayload | null> {
  if (!token) return null;

  const [body, signature] = token.split(".");
  if (!body || !signature) return null;

  const valid = await verifySignature(body, signature);
  if (!valid) return null;

  try {
    const payload = JSON.parse(fromBase64Url(body)) as ElevationGrantPayload;
    if (payload.expiresAt <= Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function getElevationGrantCookieOptions() {
  return {
    name: ELEVATION_GRANT_COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ELEVATION_TTL_SECONDS,
  };
}

export function payloadToGrant(payload: ElevationGrantPayload) {
  return {
    id: payload.grantId,
    baseUserId: payload.baseUserId,
    baseSessionId: payload.baseSessionId,
    elevatorUserId: payload.elevatorUserId,
    elevatorRoleId: payload.elevatorRoleId,
    elevatorName: payload.elevatorName,
    grantedPermissions: payload.grantedPermissions,
    targetPermission: payload.targetPermission,
    callbackUrl: payload.callbackUrl,
    issuedAt: payload.issuedAt,
    expiresAt: new Date(payload.expiresAt).toISOString(),
    revokedAt: null,
  };
}
