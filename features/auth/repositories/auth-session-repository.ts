import { buildAuthUser } from "@/features/auth/builders/auth-user-builder";
import type { AuthSession, LoginInput } from "@/features/auth/types";
import { getSessionExpiry, sessionToTokenPayload } from "@/features/auth/utils/session-token";
import { authenticationService } from "@/features/identity/services/authentication-service";
import { getIdentityStore } from "@/features/identity/repository/identity-store";
import { normalizeUsername } from "@/features/identity/utils/identity-utils";
import { generateId } from "@/lib/core/utils/id";

function findUserByIdentifier(identifier: string) {
  const store = getIdentityStore();
  const trimmed = identifier.trim();
  const normalizedUsername = normalizeUsername(trimmed);

  const byUsername = store.users
    .findAll()
    .find((user) => user.username.toLowerCase() === normalizedUsername);
  if (byUsername) return byUsername;

  const normalizedEmail = trimmed.toLowerCase();
  return (
    store.users.findAll().find((user) => user.email.toLowerCase() === normalizedEmail) ??
    null
  );
}

export function authenticateCredentials(
  identifier: string,
  password: string
) {
  const byUsername = authenticationService.authenticate(identifier, password);
  if (byUsername) return byUsername;

  const user = findUserByIdentifier(identifier);
  if (!user) return null;
  if (user.status !== "active") return null;
  if (user.password !== password) return null;
  return user;
}

export function createAuthSession(
  userId: string,
  rememberMe: boolean,
  loginAt?: string
): AuthSession {
  const store = getIdentityStore();
  const user = store.users.findById(userId);
  if (!user) {
    throw new Error("User not found.");
  }

  const authUser = buildAuthUser(user, loginAt ?? new Date().toISOString());
  const sessionId = generateId("session");

  return {
    id: sessionId,
    userId: user.id,
    expiresAt: getSessionExpiry(rememberMe),
    rememberMe,
    user: authUser,
  };
}

export function loginWithCredentials(input: LoginInput): AuthSession | null {
  const user = authenticateCredentials(input.identifier, input.password);
  if (!user) return null;

  const signInResult = authenticationService.signIn({
    username: user.username,
    password: input.password,
    rememberMe: input.rememberMe,
  });

  if (!signInResult) return null;

  return {
    id: signInResult.session.id,
    userId: user.id,
    expiresAt: signInResult.session.expiresAt,
    rememberMe: signInResult.session.rememberMe,
    user: buildAuthUser(user, signInResult.session.loginAt),
  };
}

export function getSessionFromTokenPayload(payload: {
  sessionId: string;
  userId: string;
}): AuthSession | null {
  const store = getIdentityStore();
  const user = store.users.findById(payload.userId);
  if (!user || user.status !== "active") return null;

  const session = store.sessions.findById(payload.sessionId);
  const loginAt = session?.loginAt ?? user.updatedAt;

  return createAuthSession(user.id, session?.rememberMe ?? false, loginAt);
}

export { sessionToTokenPayload };
