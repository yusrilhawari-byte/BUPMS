"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_ROUTES } from "@/features/auth/constants/routes";
import { useAuth } from "@/features/auth/hooks/use-auth";
import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import { usePrivilegeElevation } from "@/features/privilege-elevation/hooks/use-privilege-elevation";
import { PERMISSION_LABELS } from "@/features/privilege-elevation/constants";

export function ElevationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isLoading: authLoading, isAuthenticated } = useAuth();
  const {
    isLoading: elevationLoading,
    hasEffectivePermission,
    openElevationDialog,
    isElevationAvailable,
    dialogOpen,
  } = usePrivilegeElevation();

  const permission = searchParams.get("permission") as AuthPermissionCode | null;
  const callbackUrl = searchParams.get("callbackUrl") ?? AUTH_ROUTES.home;

  useEffect(() => {
    if (authLoading || elevationLoading) return;

    if (!isAuthenticated) {
      router.replace(
        `${AUTH_ROUTES.login}?callbackUrl=${encodeURIComponent(window.location.pathname + window.location.search)}`
      );
      return;
    }

    if (!permission) {
      router.replace(AUTH_ROUTES.home);
      return;
    }

    if (hasEffectivePermission(permission)) {
      router.replace(callbackUrl);
      return;
    }

    if (!isElevationAvailable(permission)) {
      router.replace(AUTH_ROUTES.forbidden);
      return;
    }

    if (!dialogOpen) {
      openElevationDialog(permission, callbackUrl);
    }
  }, [
    authLoading,
    callbackUrl,
    dialogOpen,
    elevationLoading,
    hasEffectivePermission,
    isAuthenticated,
    isElevationAvailable,
    openElevationDialog,
    permission,
    router,
  ]);

  const label = permission ? PERMISSION_LABELS[permission] ?? permission : "Protected module";

  return (
    <LoadingState label={`Preparing authorization for ${label}…`} />
  );
}
