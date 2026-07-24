"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { AuthContext } from "@/features/auth/context/auth-context";
import { AUTH_API_ROUTES } from "@/features/auth/constants/routes";
import type { AuthSession, LoginInput } from "@/features/auth/types";
import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import type { AuthRoleId } from "@/features/auth/constants/roles";
import {
  hasPermission as checkPermission,
  hasRole as checkRole,
} from "@/features/auth/utils/permissions";

type AuthProviderProps = {
  children: React.ReactNode;
  initialSession?: AuthSession | null;
};

export function AuthProvider({ children, initialSession = null }: AuthProviderProps) {
  const [session, setSession] = useState<AuthSession | null>(initialSession);
  const [isLoading, setIsLoading] = useState(!initialSession);

  const refreshSession = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch(AUTH_API_ROUTES.session, {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        setSession(null);
        return;
      }

      const data = (await response.json()) as { session: AuthSession | null };
      setSession(data.session);
    } catch {
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!initialSession) {
      void refreshSession();
    }
  }, [initialSession, refreshSession]);

  const login = useCallback(async (input: LoginInput) => {
    const response = await fetch(AUTH_API_ROUTES.login, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(input),
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as { error?: string } | null;
      return { success: false, error: body?.error ?? "Invalid credentials." };
    }

    const data = (await response.json()) as { session: AuthSession };
    setSession(data.session);
    return { success: true };
  }, []);

  const logout = useCallback(async () => {
    await fetch(AUTH_API_ROUTES.logout, {
      method: "POST",
      credentials: "include",
    });
    setSession(null);
  }, []);

  const hasPermission = useCallback(
    (permission: AuthPermissionCode) => {
      if (!session) return false;
      return checkPermission(session.user.roleId, permission);
    },
    [session]
  );

  const hasRole = useCallback(
    (roleId: AuthRoleId) => {
      if (!session) return false;
      return checkRole(session.user.roleId, roleId);
    },
    [session]
  );

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      isLoading,
      isAuthenticated: !!session,
      login,
      logout,
      refreshSession,
      hasPermission,
      hasRole,
    }),
    [session, isLoading, login, logout, refreshSession, hasPermission, hasRole]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
