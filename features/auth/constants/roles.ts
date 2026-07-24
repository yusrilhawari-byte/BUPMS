import { ROLE_IDS } from "@/features/identity/constants/identity-config";

/** Application-layer role identifiers (APP-001). */
export const AUTH_ROLE_IDS = {
  administrator: "auth-role-administrator",
  plantManager: "auth-role-plant-manager",
  engineeringManager: "auth-role-engineering-manager",
  utilityEngineer: "auth-role-utility-engineer",
  supervisor: "auth-role-supervisor",
  operator: "auth-role-operator",
  viewer: "auth-role-viewer",
} as const;

export type AuthRoleId = (typeof AUTH_ROLE_IDS)[keyof typeof AUTH_ROLE_IDS];

export const AUTH_ROLE_NAMES: Record<AuthRoleId, string> = {
  [AUTH_ROLE_IDS.administrator]: "Administrator",
  [AUTH_ROLE_IDS.plantManager]: "Plant Manager",
  [AUTH_ROLE_IDS.engineeringManager]: "Engineering Manager",
  [AUTH_ROLE_IDS.utilityEngineer]: "Utility Engineer",
  [AUTH_ROLE_IDS.supervisor]: "Supervisor",
  [AUTH_ROLE_IDS.operator]: "Operator",
  [AUTH_ROLE_IDS.viewer]: "Viewer",
};

/** Maps application roles to underlying identity role IDs. */
export const AUTH_ROLE_TO_IDENTITY: Record<AuthRoleId, string> = {
  [AUTH_ROLE_IDS.administrator]: ROLE_IDS.administrator,
  [AUTH_ROLE_IDS.plantManager]: ROLE_IDS.engineeringManager,
  [AUTH_ROLE_IDS.engineeringManager]: ROLE_IDS.engineeringManager,
  [AUTH_ROLE_IDS.utilityEngineer]: ROLE_IDS.operator,
  [AUTH_ROLE_IDS.supervisor]: ROLE_IDS.engineeringSupervisor,
  [AUTH_ROLE_IDS.operator]: ROLE_IDS.operator,
  [AUTH_ROLE_IDS.viewer]: ROLE_IDS.guest,
};

/** Role priority for primary role resolution (highest first). */
export const AUTH_ROLE_PRIORITY: AuthRoleId[] = [
  AUTH_ROLE_IDS.administrator,
  AUTH_ROLE_IDS.plantManager,
  AUTH_ROLE_IDS.engineeringManager,
  AUTH_ROLE_IDS.supervisor,
  AUTH_ROLE_IDS.utilityEngineer,
  AUTH_ROLE_IDS.operator,
  AUTH_ROLE_IDS.viewer,
];
