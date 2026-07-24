import type { UserRecord } from "@/features/identity/domain/user";
import { getIdentityStore } from "@/features/identity/repository/identity-store";
import { sanitizeUserForPublic } from "@/features/identity/seeds/identity-seed";
import { sessionEngine } from "@/features/identity/services/session-engine";
import { permissionEngine } from "@/features/identity/services/permission-engine";
import { normalizeUsername } from "@/features/identity/utils/identity-utils";

export type AuthenticateInput = {
  username: string;
  password: string;
};

export type SignInInput = AuthenticateInput & {
  rememberMe?: boolean;
};

/**
 * Mock authentication service (no NextAuth, JWT, or middleware).
 */
export class AuthenticationService {
  private readonly store = getIdentityStore();

  authenticate(username: string, password: string): UserRecord | null {
    const normalized = normalizeUsername(username);
    const user = this.store.users
      .findAll()
      .find((entry) => entry.username.toLowerCase() === normalized);

    if (!user) return null;
    if (user.status !== "active") return null;
    if (user.password !== password) return null;

    return user;
  }

  signIn(input: SignInInput) {
    const user = this.authenticate(input.username, input.password);
    if (!user) return null;

    const session = sessionEngine.createSession(user, input.rememberMe ?? false);
    return {
      user: sanitizeUserForPublic(user),
      session,
    };
  }

  signOut() {
    return sessionEngine.signOut();
  }

  currentUser(): UserRecord | null {
    const user = sessionEngine.getCurrentUser();
    return user ? sanitizeUserForPublic(user) : null;
  }

  refreshSession() {
    return sessionEngine.refreshSession();
  }

  hasPermission(userId: string, permissionCode: string): boolean {
    return permissionEngine.hasPermission(userId, permissionCode);
  }
}

export const authenticationService = new AuthenticationService();
