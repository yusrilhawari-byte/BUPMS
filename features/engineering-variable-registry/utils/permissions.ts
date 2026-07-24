import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { EVR_PERMISSIONS } from "@/features/engineering-variable-registry/constants";

export const EVR_AUTH_PERMISSIONS = {
  read: AUTH_PERMISSIONS.evrRead,
  create: AUTH_PERMISSIONS.evrCreate,
  update: AUTH_PERMISSIONS.evrUpdate,
  archive: AUTH_PERMISSIONS.evrArchive,
  restore: AUTH_PERMISSIONS.evrRestore,
  clone: AUTH_PERMISSIONS.evrClone,
} as const;

/** Maps EVR permission codes to auth layer (for documentation). */
export const EVR_PERMISSION_MAP = {
  [EVR_PERMISSIONS.read]: AUTH_PERMISSIONS.evrRead,
  [EVR_PERMISSIONS.create]: AUTH_PERMISSIONS.evrCreate,
  [EVR_PERMISSIONS.update]: AUTH_PERMISSIONS.evrUpdate,
  [EVR_PERMISSIONS.archive]: AUTH_PERMISSIONS.evrArchive,
  [EVR_PERMISSIONS.restore]: AUTH_PERMISSIONS.evrRestore,
  [EVR_PERMISSIONS.clone]: AUTH_PERMISSIONS.evrClone,
} as const;
