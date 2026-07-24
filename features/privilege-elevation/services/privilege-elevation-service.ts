import { buildAuthUser } from "@/features/auth/builders/auth-user-builder";
import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import type { AuthRoleId } from "@/features/auth/constants/roles";
import { authenticateCredentials } from "@/features/auth/repositories/auth-session-repository";
import { hasPermission } from "@/features/auth/utils/permissions";
import { generateId } from "@/lib/core/utils/id";
import {
  ELEVATION_TTL_MS,
} from "@/features/privilege-elevation/constants";
import type {
  ElevateInput,
  ElevateResult,
  ElevationGrant,
  ElevationGrantPayload,
  ElevationStatusResponse,
} from "@/features/privilege-elevation/types";
import {
  createElevationGrantToken,
  parseElevationGrantToken,
  payloadToGrant,
} from "@/features/privilege-elevation/utils/elevation-token";
import {
  getEffectivePermissions,
  getEligibleElevatorRoleLabels,
  isElevationAvailable,
  resolveActiveGrant,
} from "@/features/privilege-elevation/utils/effective-permissions";

function logElevationEvent(
  event: string,
  detail: Record<string, string | null | undefined>
): void {
  if (process.env.NODE_ENV === "production") return;
  console.info(`[privilege-elevation] ${event}`, detail);
}

class PrivilegeElevationService {
  isElevationAvailable(permission: AuthPermissionCode): boolean {
    return isElevationAvailable(permission);
  }

  getEligibleElevatorRoleLabels(permission: AuthPermissionCode): string[] {
    return getEligibleElevatorRoleLabels(permission);
  }

  async refreshGrantFromToken(
    token: string | null | undefined
  ): Promise<ElevationGrantPayload | null> {
    return parseElevationGrantToken(token);
  }

  async getStatus(
    token: string | null | undefined,
    userId: string,
    sessionId: string,
    roleId: AuthRoleId
  ): Promise<ElevationStatusResponse> {
    const raw = await parseElevationGrantToken(token);
    const active = resolveActiveGrant(raw, userId, sessionId);

    return {
      grant: active ? payloadToGrant(active) : null,
      effectivePermissions: getEffectivePermissions(roleId, active),
    };
  }

  async authenticateAndElevate(input: ElevateInput): Promise<ElevateResult> {
    if (!isElevationAvailable(input.permission)) {
      logElevationEvent("failed", {
        reason: "unavailable",
        permission: input.permission,
        baseUserId: input.baseUserId,
      });
      return {
        success: false,
        error: "No authorized role can grant this permission.",
        reason: "unavailable",
      };
    }

    const elevatorUser = authenticateCredentials(input.identifier, input.password);
    if (!elevatorUser) {
      logElevationEvent("failed", {
        reason: "invalid_credentials",
        permission: input.permission,
        baseUserId: input.baseUserId,
      });
      return {
        success: false,
        error: "Invalid username, email, or password.",
        reason: "invalid_credentials",
      };
    }

    const authUser = buildAuthUser(elevatorUser);
    if (!hasPermission(authUser.roleId, input.permission)) {
      logElevationEvent("failed", {
        reason: "insufficient_privilege",
        permission: input.permission,
        baseUserId: input.baseUserId,
        elevatorUserId: authUser.id,
      });
      return {
        success: false,
        error: "This account is not authorized for the requested module.",
        reason: "insufficient_privilege",
      };
    }

    if (authUser.id === input.baseUserId) {
      return {
        success: false,
        error: "Sign in with a different authorized account to elevate access.",
        reason: "self_elevation",
      };
    }

    const issuedAt = new Date().toISOString();
    const expiresAt = Date.now() + ELEVATION_TTL_MS;
    const grantId = generateId("elevation-grant");

    const payload: ElevationGrantPayload = {
      grantId,
      baseUserId: input.baseUserId,
      baseSessionId: input.baseSessionId,
      elevatorUserId: authUser.id,
      elevatorRoleId: authUser.roleId,
      elevatorName: authUser.fullName,
      grantedPermissions: [input.permission],
      targetPermission: input.permission,
      callbackUrl: input.callbackUrl ?? null,
      issuedAt,
      expiresAt,
    };

    const token = await createElevationGrantToken(payload);
    const grant = payloadToGrant(payload);

    logElevationEvent("granted", {
      grantId,
      permission: input.permission,
      baseUserId: input.baseUserId,
      elevatorUserId: authUser.id,
      elevatorRoleId: authUser.roleId,
    });

    return { success: true, grant, token };
  }
}

export const privilegeElevationService = new PrivilegeElevationService();

export type { ElevationGrant };
