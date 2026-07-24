"use client";

import { createContext } from "react";

import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import type {
  ElevationGrant,
  ElevationRequestState,
} from "@/features/privilege-elevation/types";

export type PrivilegeElevationContextValue = {
  grant: ElevationGrant | null;
  effectivePermissions: AuthPermissionCode[];
  isLoading: boolean;
  isElevating: boolean;
  dialogOpen: boolean;
  pendingRequest: ElevationRequestState | null;
  hasEffectivePermission: (permission: AuthPermissionCode) => boolean;
  openElevationDialog: (permission: AuthPermissionCode, callbackUrl?: string) => void;
  closeElevationDialog: () => void;
  elevate: (input: {
    identifier: string;
    password: string;
  }) => Promise<{ success: boolean; error?: string }>;
  revokeElevation: () => Promise<void>;
  refreshElevationStatus: () => Promise<void>;
  isElevationAvailable: (permission: AuthPermissionCode) => boolean;
  getEligibleRoleLabels: (permission: AuthPermissionCode) => string[];
};

export const PrivilegeElevationContext =
  createContext<PrivilegeElevationContextValue | null>(null);
