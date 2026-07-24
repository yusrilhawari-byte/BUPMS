"use client";

import { useAuth } from "@/features/auth/hooks/use-auth";
import type { AuthPermissionCode } from "@/features/auth/constants/permissions";

export function usePermission(permission?: AuthPermissionCode) {
  const { hasPermission, user } = useAuth();

  return {
    hasPermission,
    canAccess: permission ? hasPermission(permission) : true,
    permissions: user?.permissions ?? [],
  };
}
