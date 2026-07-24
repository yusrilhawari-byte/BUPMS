import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { LOGSHEET_PERMISSIONS } from "@/features/production-logsheet/constants";

export const LOGSHEET_AUTH_PERMISSIONS = {
  read: AUTH_PERMISSIONS.logsheetRead,
  execute: AUTH_PERMISSIONS.logsheetExecute,
  manage: AUTH_PERMISSIONS.logsheetManage,
} as const;

export function canExecuteLogsheet(permissions: string[]): boolean {
  return permissions.includes(LOGSHEET_PERMISSIONS.execute);
}

export function canManageLogsheet(permissions: string[]): boolean {
  return permissions.includes(LOGSHEET_PERMISSIONS.manage);
}
