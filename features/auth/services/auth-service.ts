import {
  loginWithCredentials,
  sessionToTokenPayload,
} from "@/features/auth/repositories/auth-session-repository";
import type { AuthSession, LoginInput } from "@/features/auth/types";
import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import type { AuthRoleId } from "@/features/auth/constants/roles";
import {
  createSessionToken,
  getSessionCookieOptions,
  parseSessionToken,
} from "@/features/auth/utils/session-token";
import {
  hasPermission as checkPermission,
  hasRole as checkRole,
} from "@/features/auth/utils/permissions";
import { buildAuthUser } from "@/features/auth/builders/auth-user-builder";
import { authenticationService } from "@/features/identity/services/authentication-service";
import { getIdentityStore } from "@/features/identity/repository/identity-store";
import { validateLogin } from "@/features/auth/validators";

export class AuthService {
  async login(input: LoginInput): Promise<{ session: AuthSession; token: string } | null> {
    const validation = validateLogin({
      identifier: input.identifier,
      password: input.password,
      rememberMe: input.rememberMe ?? false,
      loginMode: input.identifier.includes("@") ? "email" : "username",
    });

    if (!validation.success) {
      return null;
    }

    const session = loginWithCredentials(input);
    if (!session) return null;

    const token = await createSessionToken(sessionToTokenPayload(session));
    return { session, token };
  }

  async logout(): Promise<void> {
    authenticationService.signOut();
  }

  async refreshSession(token: string | null): Promise<AuthSession | null> {
    const payload = await parseSessionToken(token);
    if (!payload) return null;

    const store = getIdentityStore();
    const user = store.users.findById(payload.userId);
    if (!user || user.status !== "active") return null;

    authenticationService.refreshSession();
    const loginAt = store.sessions.findById(payload.sessionId)?.loginAt ?? null;

    return {
      id: payload.sessionId,
      userId: payload.userId,
      expiresAt: new Date(payload.expiresAt).toISOString(),
      rememberMe: payload.rememberMe,
      user: buildAuthUser(user, loginAt),
    };
  }

  hasPermission(session: AuthSession | null, permission: AuthPermissionCode): boolean {
    if (!session) return false;
    return checkPermission(session.user.roleId, permission);
  }

  hasRole(session: AuthSession | null, roleId: AuthRoleId): boolean {
    if (!session) return false;
    return checkRole(session.user.roleId, roleId);
  }

  getCurrentUser(session: AuthSession | null) {
    return session?.user ?? null;
  }

  getCookieOptions(rememberMe: boolean) {
    return getSessionCookieOptions(rememberMe);
  }
}

export const authService = new AuthService();
