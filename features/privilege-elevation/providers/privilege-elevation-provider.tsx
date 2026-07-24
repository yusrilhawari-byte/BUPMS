"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";

import { AUTH_ROUTES } from "@/features/auth/constants/routes";
import { useAuth } from "@/features/auth/hooks/use-auth";
import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import { AuthorizationRequiredDialog } from "@/features/privilege-elevation/components/authorization-required-dialog";
import { PrivilegeElevationContext } from "@/features/privilege-elevation/context/privilege-elevation-context";
import {
  ELEVATION_API_ROUTES,
  PERMISSION_LABELS,
} from "@/features/privilege-elevation/constants";
import type {
  ElevationGrant,
  ElevationRequestState,
  ElevationStatusResponse,
} from "@/features/privilege-elevation/types";
import { getEligibleElevatorRoleLabels, isElevationAvailable } from "@/features/privilege-elevation/utils/effective-permissions";

type PrivilegeElevationProviderProps = {
  children: ReactNode;
};

export function PrivilegeElevationProvider({ children }: PrivilegeElevationProviderProps) {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading, session, hasPermission } = useAuth();
  const [grant, setGrant] = useState<ElevationGrant | null>(null);
  const [effectivePermissions, setEffectivePermissions] = useState<AuthPermissionCode[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isElevating, setIsElevating] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pendingRequest, setPendingRequest] = useState<ElevationRequestState | null>(null);
  const [dialogError, setDialogError] = useState<string | null>(null);

  const refreshElevationStatus = useCallback(async () => {
    if (!isAuthenticated) {
      setGrant(null);
      setEffectivePermissions([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(ELEVATION_API_ROUTES.status, {
        method: "GET",
        credentials: "include",
      });
      if (!response.ok) {
        setGrant(null);
        setEffectivePermissions(session?.user.permissions ?? []);
        return;
      }
      const data = (await response.json()) as ElevationStatusResponse;
      setGrant(data.grant);
      setEffectivePermissions(data.effectivePermissions);
    } catch {
      setGrant(null);
      setEffectivePermissions(session?.user.permissions ?? []);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, session?.user.permissions]);

  useEffect(() => {
    if (authLoading) return;
    void refreshElevationStatus();
  }, [authLoading, isAuthenticated, session?.user.id, refreshElevationStatus]);

  const hasEffectivePermission = useCallback(
    (permission: AuthPermissionCode) => {
      if (hasPermission(permission)) return true;
      return effectivePermissions.includes(permission);
    },
    [effectivePermissions, hasPermission]
  );

  const openElevationDialog = useCallback(
    (permission: AuthPermissionCode, callbackUrl?: string) => {
      if (!isElevationAvailable(permission)) {
        router.replace(AUTH_ROUTES.forbidden);
        return;
      }

      setDialogError(null);
      setPendingRequest({
        permission,
        callbackUrl: callbackUrl ?? window.location.pathname,
        moduleLabel: PERMISSION_LABELS[permission],
      });
      setDialogOpen(true);
    },
    [router]
  );

  const closeElevationDialog = useCallback(() => {
    setDialogOpen(false);
    setDialogError(null);
    setPendingRequest(null);
  }, []);

  const elevate = useCallback(
    async (input: { identifier: string; password: string }) => {
      if (!pendingRequest) {
        return { success: false, error: "No elevation request active." };
      }

      setIsElevating(true);
      setDialogError(null);

      try {
        const response = await fetch(ELEVATION_API_ROUTES.elevate, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            permission: pendingRequest.permission,
            identifier: input.identifier,
            password: input.password,
            callbackUrl: pendingRequest.callbackUrl,
          }),
        });

        const body = (await response.json().catch(() => null)) as {
          error?: string;
          grant?: ElevationGrant;
          effectivePermissions?: AuthPermissionCode[];
        } | null;

        if (!response.ok) {
          const message = body?.error ?? "Authorization failed.";
          setDialogError(message);
          return { success: false, error: message };
        }

        setGrant(body?.grant ?? null);
        setEffectivePermissions(body?.effectivePermissions ?? []);
        setDialogOpen(false);

        const target = pendingRequest.callbackUrl;
        setPendingRequest(null);
        router.push(target);
        return { success: true };
      } catch {
        const message = "Authorization failed.";
        setDialogError(message);
        return { success: false, error: message };
      } finally {
        setIsElevating(false);
      }
    },
    [pendingRequest, router]
  );

  const revokeElevation = useCallback(async () => {
    await fetch(ELEVATION_API_ROUTES.revoke, {
      method: "POST",
      credentials: "include",
    });
    await refreshElevationStatus();
  }, [refreshElevationStatus]);

  const handleCancel = useCallback(() => {
    closeElevationDialog();
    if (window.location.pathname.startsWith(AUTH_ROUTES.elevation)) {
      router.replace(AUTH_ROUTES.home);
    }
  }, [closeElevationDialog, router]);

  const handleAuthorize = useCallback(
    async (credentials: { identifier: string; password: string }) => {
      await elevate(credentials);
    },
    [elevate]
  );

  const eligibleRoles = useMemo(
    () =>
      pendingRequest ? getEligibleElevatorRoleLabels(pendingRequest.permission) : [],
    [pendingRequest]
  );

  const value = useMemo(
    () => ({
      grant,
      effectivePermissions,
      isLoading: authLoading || isLoading,
      isElevating,
      dialogOpen,
      pendingRequest,
      hasEffectivePermission,
      openElevationDialog,
      closeElevationDialog,
      elevate,
      revokeElevation,
      refreshElevationStatus,
      isElevationAvailable,
      getEligibleRoleLabels: getEligibleElevatorRoleLabels,
    }),
    [
      grant,
      effectivePermissions,
      authLoading,
      isLoading,
      isElevating,
      dialogOpen,
      pendingRequest,
      hasEffectivePermission,
      openElevationDialog,
      closeElevationDialog,
      elevate,
      revokeElevation,
      refreshElevationStatus,
    ]
  );

  return (
    <PrivilegeElevationContext.Provider value={value}>
      {children}
      <AuthorizationRequiredDialog
        open={dialogOpen}
        request={pendingRequest}
        eligibleRoles={eligibleRoles}
        isSubmitting={isElevating}
        error={dialogError}
        onAuthorize={handleAuthorize}
        onCancel={handleCancel}
      />
    </PrivilegeElevationContext.Provider>
  );
}
