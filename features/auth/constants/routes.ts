import { AUTH_PERMISSIONS, type AuthPermissionCode } from "@/features/auth/constants/permissions";

export const AUTH_ROUTES = {
  login: "/login",
  logout: "/logout",
  profile: "/profile",
  accountSettings: "/settings/account",
  users: "/users",
  usersNew: "/users/new",
  userDetail: (id: string) => `/users/${id}`,
  unauthorized: "/unauthorized",
  forbidden: "/forbidden",
  home: "/mission-control",
  elevation: "/auth/elevation",
} as const;

export const PUBLIC_ROUTES = new Set<string>([
  AUTH_ROUTES.login,
  AUTH_ROUTES.unauthorized,
  AUTH_ROUTES.forbidden,
]);

export type RouteProtection = {
  pattern: RegExp;
  permissions: AuthPermissionCode[];
  requireAll?: boolean;
};

/** Route → required permissions (empty = authenticated only). */
export const PROTECTED_ROUTE_RULES: RouteProtection[] = [
  { pattern: /^\/profile\/?$/, permissions: [AUTH_PERMISSIONS.profileRead] },
  {
    pattern: /^\/settings\/account\/?$/,
    permissions: [AUTH_PERMISSIONS.settingsRead],
  },
  { pattern: /^\/users\/?$/, permissions: [AUTH_PERMISSIONS.userRead] },
  { pattern: /^\/users\/new\/?$/, permissions: [AUTH_PERMISSIONS.userCreate] },
  {
    pattern: /^\/users\/[^/]+\/?$/,
    permissions: [AUTH_PERMISSIONS.userRead],
  },
  { pattern: /^\/master-data\/?$/, permissions: [AUTH_PERMISSIONS.masterDataRead] },
  {
    pattern: /^\/master-data\/company\/?$/,
    permissions: [AUTH_PERMISSIONS.masterDataRead],
  },
  {
    pattern: /^\/master-data\/plants\/?$/,
    permissions: [AUTH_PERMISSIONS.masterDataRead],
  },
  {
    pattern: /^\/master-data\/areas\/?$/,
    permissions: [AUTH_PERMISSIONS.masterDataRead],
  },
  {
    pattern: /^\/master-data\/utilities\/?$/,
    permissions: [AUTH_PERMISSIONS.masterDataRead],
  },
  {
    pattern: /^\/master-data\/equipment\/?$/,
    permissions: [AUTH_PERMISSIONS.masterDataRead],
  },
  {
    pattern: /^\/master-data\/equipment\/new\/?$/,
    permissions: [AUTH_PERMISSIONS.masterDataCreate],
  },
  {
    pattern: /^\/master-data\/equipment\/[^/]+\/edit\/?$/,
    permissions: [AUTH_PERMISSIONS.masterDataUpdate],
  },
  {
    pattern: /^\/master-data\/equipment\/[^/]+\/?$/,
    permissions: [AUTH_PERMISSIONS.masterDataRead],
  },
  { pattern: /^\/engineering-variables\/?$/, permissions: [AUTH_PERMISSIONS.evrRead] },
  {
    pattern: /^\/engineering-variables\/library\/?$/,
    permissions: [AUTH_PERMISSIONS.evrRead],
  },
  {
    pattern: /^\/engineering-variables\/new\/?$/,
    permissions: [AUTH_PERMISSIONS.evrCreate],
  },
  {
    pattern: /^\/engineering-variables\/[^/]+\/edit\/?$/,
    permissions: [AUTH_PERMISSIONS.evrUpdate],
  },
  {
    pattern: /^\/engineering-variables\/[^/]+\/?$/,
    permissions: [AUTH_PERMISSIONS.evrRead],
  },
  { pattern: /^\/logsheet\/?$/, permissions: [AUTH_PERMISSIONS.logsheetRead] },
  { pattern: /^\/observations\/?$/, permissions: [AUTH_PERMISSIONS.observationRead] },
  { pattern: /^\/snapshots\/?$/, permissions: [AUTH_PERMISSIONS.snapshotRead] },
  { pattern: /^\/executions\/?$/, permissions: [AUTH_PERMISSIONS.executionRead] },
  { pattern: /^\/analysis\/?$/, permissions: [AUTH_PERMISSIONS.analysisRead] },
  { pattern: /^\/shift-reports\/?$/, permissions: [AUTH_PERMISSIONS.shiftReportRead] },
  { pattern: /^\/approvals\/?$/, permissions: [AUTH_PERMISSIONS.approvalRead] },
  { pattern: /^\/system-validation\/?$/, permissions: [AUTH_PERMISSIONS.validationRead] },
  { pattern: /^\/dashboard\/?$/, permissions: [AUTH_PERMISSIONS.dashboardRead] },
  { pattern: /^\/reports\/export\/?$/, permissions: [AUTH_PERMISSIONS.exportRead] },
  { pattern: /^\/executive-dashboard\/?$/, permissions: [AUTH_PERMISSIONS.executiveRead] },
];

export const AUTH_API_ROUTES = {
  login: "/api/auth/login",
  logout: "/api/auth/logout",
  session: "/api/auth/session",
} as const;
