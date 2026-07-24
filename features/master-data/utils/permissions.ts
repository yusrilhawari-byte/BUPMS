import { MASTER_DATA_PERMISSIONS } from "@/features/master-data/constants";

/** Re-export master data permissions for auth integration. */
export const MASTER_DATA_AUTH_PERMISSIONS = MASTER_DATA_PERMISSIONS;

export function masterDataPermissionGuard(
  hasPermission: (code: string) => boolean,
  action: keyof typeof MASTER_DATA_PERMISSIONS
): boolean {
  return hasPermission(MASTER_DATA_PERMISSIONS[action]);
}
