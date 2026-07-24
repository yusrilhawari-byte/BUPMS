import type { AuthPermissionCode } from "@/features/auth/constants/permissions";

export const ELEVATION_GRANT_COOKIE = "bupms-elevation-grant";

/** Default elevation TTL — 30 minutes. */
export const ELEVATION_TTL_MS = 30 * 60 * 1000;

export const ELEVATION_TTL_SECONDS = ELEVATION_TTL_MS / 1000;

export const ELEVATION_ROUTES = {
  elevation: "/auth/elevation",
} as const;

export const ELEVATION_API_ROUTES = {
  elevate: "/api/privilege-elevation/elevate",
  revoke: "/api/privilege-elevation/revoke",
  status: "/api/privilege-elevation/status",
} as const;

export const PERMISSION_LABELS: Partial<Record<AuthPermissionCode, string>> = {
  "executive.read": "Executive Dashboard",
  "user.read": "User Management",
  "user.create": "Create User",
  "master-data.read": "Master Data",
  "evr.read": "Engineering Variables",
  "logsheet.read": "Production Logsheet",
  "approval.read": "Approvals",
  "export.read": "Report Export",
};
