import type { UserStatus } from "@/features/identity/types";

export const IDENTITY_STORAGE_KEY = "bupms-identity-store-v2";

export const IDENTITY_SESSION_STORAGE_KEY = "bupms-identity-active-session";

export const DEFAULT_USER_STATUS: UserStatus = "active";

export const DEFAULT_ROLE_ID = "role-operator";

export const ROLE_IDS = {
  administrator: "role-administrator",
  engineeringSupervisor: "role-engineering-supervisor",
  operator: "role-operator",
  engineeringManager: "role-engineering-manager",
  guest: "role-guest",
} as const;

export const ROLE_NAMES = {
  [ROLE_IDS.administrator]: "Administrator",
  [ROLE_IDS.engineeringSupervisor]: "Engineering Supervisor",
  [ROLE_IDS.operator]: "Operator",
  [ROLE_IDS.engineeringManager]: "Engineering Manager",
  [ROLE_IDS.guest]: "Guest",
} as const;

export const ROLE_PRIORITY: string[] = [
  ROLE_IDS.administrator,
  ROLE_IDS.engineeringManager,
  ROLE_IDS.engineeringSupervisor,
  ROLE_IDS.operator,
  ROLE_IDS.guest,
];

export const PERMISSION_CODES = {
  sessionCreate: "session.create",
  sessionSubmit: "session.submit",
  sessionEdit: "session.edit",
  sessionApprove: "session.approve",
  sessionReject: "session.reject",
  sessionClose: "session.close",
  assetRead: "asset.read",
  assetEdit: "asset.edit",
  assetDelete: "asset.delete",
  logsheetCreate: "logsheet.create",
  logsheetSubmit: "logsheet.submit",
  reportExport: "report.export",
  ruleEdit: "rule.edit",
  rulePublish: "rule.publish",
  formulaPublish: "formula.publish",
  knowledgePublish: "knowledge.publish",
  jarvisAsk: "jarvis.ask",
  templatePublish: "template.publish",
  auditRead: "audit.read",
  userManage: "user.manage",
} as const;

export const PERMISSION_IDS = {
  sessionCreate: "perm-session-create",
  sessionSubmit: "perm-session-submit",
  sessionEdit: "perm-session-edit",
  sessionApprove: "perm-session-approve",
  sessionReject: "perm-session-reject",
  sessionClose: "perm-session-close",
  assetRead: "perm-asset-read",
  assetEdit: "perm-asset-edit",
  assetDelete: "perm-asset-delete",
  logsheetCreate: "perm-logsheet-create",
  logsheetSubmit: "perm-logsheet-submit",
  reportExport: "perm-report-export",
  ruleEdit: "perm-rule-edit",
  rulePublish: "perm-rule-publish",
  formulaPublish: "perm-formula-publish",
  knowledgePublish: "perm-knowledge-publish",
  jarvisAsk: "perm-jarvis-ask",
  templatePublish: "perm-template-publish",
  auditRead: "perm-audit-read",
  userManage: "perm-user-manage",
} as const;

export const PLANT_IDS = {
  plantA: "plant-a-utility",
} as const;

export const DEFAULT_PLANT_ID = PLANT_IDS.plantA;

export const DEFAULT_AREA_ID = "area-boiler-house";

export const SHIFT_IDS = {
  dayA: "shift-day-a",
  dayB: "shift-day-b",
  nightA: "shift-night-a",
} as const;

export const DEFAULT_SHIFT_ID = SHIFT_IDS.dayA;

/** Legacy shift label retained for backward compatibility. */
export const DEFAULT_SHIFT = "Day Shift A";

export const DEPARTMENT_IDS = {
  operations: "dept-operations",
  engineering: "dept-engineering",
  utility: "dept-utility",
} as const;

export const DEFAULT_DEPARTMENT_ID = DEPARTMENT_IDS.operations;

export const DEMO_CURRENT_USER_ID = "user-operator-001";

export const SYSTEM_ACTOR_ID = "system";

export const SESSION_TIMEOUT_MS = 8 * 60 * 60 * 1000;

export const REMEMBER_ME_TIMEOUT_MS = 30 * 24 * 60 * 60 * 1000;

export const MOCK_PASSWORDS = {
  default: "password123",
  admin: "admin123",
  supervisor: "supervisor123",
  operator: "operator123",
  manager: "manager123",
  guest: "guest123",
} as const;

export const IDENTITY_EVENT_NAMES = {
  userCreated: "identity.user.created",
  userUpdated: "identity.user.updated",
  userDeactivated: "identity.user.deactivated",
  userActivated: "identity.user.activated",
  roleAssigned: "identity.user.role-assigned",
  roleRemoved: "identity.user.role-removed",
  plantChanged: "identity.user.plant-changed",
  departmentChanged: "identity.user.department-changed",
  signedIn: "identity.session.signed-in",
  signedOut: "identity.session.signed-out",
  sessionRefreshed: "identity.session.refreshed",
} as const;
