"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { AUTH_ROUTES } from "@/features/auth/constants/routes";
import { useAuth } from "@/features/auth/hooks/use-auth";
import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import { PrivilegeElevationGate } from "@/features/privilege-elevation/components/privilege-elevation-gate";

type ProtectedContentProps = {
  children: React.ReactNode;
  permission?: AuthPermissionCode;
  fallback?: React.ReactNode;
};

export function ProtectedContent({
  children,
  permission,
  fallback,
}: ProtectedContentProps) {
  const router = useRouter();
  const { isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      router.replace(
        `${AUTH_ROUTES.login}?callbackUrl=${encodeURIComponent(window.location.pathname)}`
      );
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return fallback ?? <LoadingState />;
  }

  if (!isAuthenticated) {
    return fallback ?? <LoadingState label="Redirecting to sign in…" />;
  }

  if (permission) {
    return (
      <PrivilegeElevationGate permission={permission} fallback={fallback}>
        {children}
      </PrivilegeElevationGate>
    );
  }

  return <>{children}</>;
}

export function RequireUserManage({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.userRead}>{children}</ProtectedContent>
  );
}
