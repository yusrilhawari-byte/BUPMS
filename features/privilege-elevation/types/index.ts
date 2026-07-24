import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import type { AuthRoleId } from "@/features/auth/constants/roles";

export type ElevationGrant = {
  id: string;
  baseUserId: string;
  baseSessionId: string;
  elevatorUserId: string;
  elevatorRoleId: AuthRoleId;
  elevatorName: string;
  grantedPermissions: AuthPermissionCode[];
  targetPermission: AuthPermissionCode;
  callbackUrl: string | null;
  issuedAt: string;
  expiresAt: string;
  revokedAt: string | null;
};

export type ElevationGrantPayload = {
  grantId: string;
  baseUserId: string;
  baseSessionId: string;
  elevatorUserId: string;
  elevatorRoleId: AuthRoleId;
  elevatorName: string;
  grantedPermissions: AuthPermissionCode[];
  targetPermission: AuthPermissionCode;
  callbackUrl: string | null;
  issuedAt: string;
  expiresAt: number;
};

export type ElevateInput = {
  permission: AuthPermissionCode;
  identifier: string;
  password: string;
  baseUserId: string;
  baseSessionId: string;
  callbackUrl?: string | null;
};

export type ElevateResult =
  | {
      success: true;
      grant: ElevationGrant;
      token: string;
    }
  | {
      success: false;
      error: string;
      reason?: "invalid_credentials" | "insufficient_privilege" | "self_elevation" | "unavailable";
    };

export type ElevationStatusResponse = {
  grant: ElevationGrant | null;
  effectivePermissions: AuthPermissionCode[];
};

export type ElevationRequestState = {
  permission: AuthPermissionCode;
  callbackUrl: string;
  moduleLabel?: string;
};
