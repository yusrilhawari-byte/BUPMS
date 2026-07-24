import {
  PERMISSION_CODES,
  permissionEngine,
} from "@/features/identity";

/**
 * Authorization facade over Identity Permission Engine for session workflow.
 */
export class SessionAuthorizationService {
  canSaveDraft(userId: string): boolean {
    return permissionEngine.hasPermission(userId, PERMISSION_CODES.sessionEdit);
  }

  canSubmit(userId: string): boolean {
    return permissionEngine.hasPermission(userId, PERMISSION_CODES.sessionSubmit);
  }

  canApprove(userId: string): boolean {
    return permissionEngine.hasPermission(userId, PERMISSION_CODES.sessionApprove);
  }

  canReject(userId: string): boolean {
    return permissionEngine.hasPermission(userId, PERMISSION_CODES.sessionReject);
  }

  canClose(userId: string): boolean {
    return permissionEngine.hasPermission(userId, PERMISSION_CODES.sessionClose);
  }

  canView(userId: string): boolean {
    return permissionEngine.hasAnyPermission(userId, [
      PERMISSION_CODES.sessionEdit,
      PERMISSION_CODES.sessionApprove,
      PERMISSION_CODES.assetRead,
      PERMISSION_CODES.auditRead,
    ]);
  }

  hasFullAccess(userId: string): boolean {
    return permissionEngine.hasPermission(userId, PERMISSION_CODES.userManage);
  }
}

export const sessionAuthorizationService = new SessionAuthorizationService();
