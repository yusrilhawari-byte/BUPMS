"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_ROUTES } from "@/features/auth/constants/routes";
import { useAuth } from "@/features/auth/hooks/use-auth";
import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import { usePrivilegeElevation } from "@/features/privilege-elevation/hooks/use-privilege-elevation";

type PrivilegeElevationGateProps = {
  children: React.ReactNode;
  permission: AuthPermissionCode;
  fallback?: React.ReactNode;
};

export function PrivilegeElevationGate({
  children,
  permission,
  fallback,
}: PrivilegeElevationGateProps) {
  const router = useRouter();
  const { isLoading: authLoading, isAuthenticated } = useAuth();
  const {
    isLoading: elevationLoading,
    hasEffectivePermission,
    openElevationDialog,
    isElevationAvailable,
    dialogOpen,
  } = usePrivilegeElevation();
  const promptedRef = useRef(false);

  useEffect(() => {
    if (authLoading || elevationLoading) return;

    if (!isAuthenticated) {
      router.replace(
        `${AUTH_ROUTES.login}?callbackUrl=${encodeURIComponent(window.location.pathname)}`
      );
      return;
    }

    if (hasEffectivePermission(permission)) {
      promptedRef.current = false;
      return;
    }

    if (!isElevationAvailable(permission)) {
      router.replace(AUTH_ROUTES.forbidden);
      return;
    }

    if (!promptedRef.current && !dialogOpen) {
      promptedRef.current = true;
      openElevationDialog(permission, window.location.pathname);
    }
  }, [
    authLoading,
    dialogOpen,
    elevationLoading,
    hasEffectivePermission,
    isAuthenticated,
    isElevationAvailable,
    openElevationDialog,
    permission,
    router,
  ]);

  if (authLoading || elevationLoading) {
    return fallback ?? <LoadingState />;
  }

  if (!isAuthenticated) {
    return fallback ?? <LoadingState label="Redirecting to sign in…" />;
  }

  if (!hasEffectivePermission(permission)) {
    return fallback ?? <LoadingState label="Authorization required…" />;
  }

  return <>{children}</>;
}
