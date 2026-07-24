import {
  IDENTITY_SESSION_STORAGE_KEY,
  REMEMBER_ME_TIMEOUT_MS,
  SESSION_TIMEOUT_MS,
} from "@/features/identity/constants/identity-config";
import type { IdentitySessionRecord } from "@/features/identity/domain/session";
import type { UserRecord } from "@/features/identity/domain/user";
import { SessionRefreshedEvent, UserSignedInEvent, UserSignedOutEvent } from "@/features/identity/domain/identity-events";
import { getIdentityStore } from "@/features/identity/repository/identity-store";
import { identityAuditService } from "@/features/identity/services/identity-audit-service";
import { permissionEngine } from "@/features/identity/services/permission-engine";
import { generateId } from "@/lib/core/utils/id";

/**
 * Session lifecycle engine for identity context management.
 */
export class SessionEngine {
  private readonly store = getIdentityStore();

  private activeSessionId: string | null = null;

  createSession(user: UserRecord, rememberMe = false): IdentitySessionRecord {
    const now = new Date();
    const timeout = rememberMe ? REMEMBER_ME_TIMEOUT_MS : SESSION_TIMEOUT_MS;
    const primaryRole = permissionEngine.getPrimaryRole(user.id);

    const session: IdentitySessionRecord = {
      id: generateId("session"),
      userId: user.id,
      activeRoleId: primaryRole?.id ?? user.roleIds[0],
      activePlantId: user.defaultPlantId,
      activeAreaId: user.defaultAreaId,
      loginAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + timeout).toISOString(),
      rememberMe,
      status: "active",
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };

    this.store.sessions.create(session);
    this.activeSessionId = session.id;
    this.persistActiveSessionId(session.id);
    this.store.persist();

    identityAuditService.publish(new UserSignedInEvent(user.id, session.id));

    return session;
  }

  getCurrentSession(): IdentitySessionRecord | null {
    const sessionId = this.resolveActiveSessionId();
    if (!sessionId) return null;

    const session = this.store.sessions.findById(sessionId);
    if (!session) return null;

    if (session.status !== "active") return null;
    if (new Date(session.expiresAt).getTime() <= Date.now()) {
      this.expireSession(session.id);
      return null;
    }

    return session;
  }

  refreshSession(sessionId?: string): IdentitySessionRecord | null {
    const targetId = sessionId ?? this.resolveActiveSessionId();
    if (!targetId) return null;

    const session = this.store.sessions.findById(targetId);
    if (!session || session.status !== "active") return null;

    const timeout = session.rememberMe ? REMEMBER_ME_TIMEOUT_MS : SESSION_TIMEOUT_MS;
    const refreshed: IdentitySessionRecord = {
      ...session,
      expiresAt: new Date(Date.now() + timeout).toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.store.sessions.update(refreshed);
    this.store.persist();
    identityAuditService.publish(new SessionRefreshedEvent(session.userId, session.id));

    return refreshed;
  }

  signOut(sessionId?: string): IdentitySessionRecord | null {
    const targetId = sessionId ?? this.resolveActiveSessionId();
    if (!targetId) return null;

    const session = this.store.sessions.findById(targetId);
    if (!session) return null;

    const signedOut: IdentitySessionRecord = {
      ...session,
      status: "signed-out",
      logoutAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.store.sessions.update(signedOut);
    this.activeSessionId = null;
    this.clearActiveSessionId();
    this.store.persist();

    identityAuditService.publish(new UserSignedOutEvent(session.userId, session.id));

    return signedOut;
  }

  getCurrentUser(): UserRecord | null {
    const session = this.getCurrentSession();
    if (!session) return null;
    return this.store.users.findById(session.userId);
  }

  private expireSession(sessionId: string): void {
    const session = this.store.sessions.findById(sessionId);
    if (!session) return;

    this.store.sessions.update({
      ...session,
      status: "expired",
      updatedAt: new Date().toISOString(),
    });
    this.activeSessionId = null;
    this.clearActiveSessionId();
    this.store.persist();
  }

  private resolveActiveSessionId(): string | null {
    if (this.activeSessionId) return this.activeSessionId;

    if (typeof window !== "undefined") {
      try {
        return window.localStorage.getItem(IDENTITY_SESSION_STORAGE_KEY);
      } catch {
        return null;
      }
    }

    return null;
  }

  private persistActiveSessionId(sessionId: string): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(IDENTITY_SESSION_STORAGE_KEY, sessionId);
    } catch {
      // ignore
    }
  }

  private clearActiveSessionId(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(IDENTITY_SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
}

export const sessionEngine = new SessionEngine();
