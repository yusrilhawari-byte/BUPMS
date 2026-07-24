import type { UserStatus } from "@/features/identity/types";
import {
  DEFAULT_AREA_ID,
  DEFAULT_DEPARTMENT_ID,
  DEFAULT_PLANT_ID,
  DEFAULT_SHIFT_ID,
  DEPARTMENT_IDS,
  MOCK_PASSWORDS,
  PERMISSION_CODES,
  PERMISSION_IDS,
  PLANT_IDS,
  ROLE_IDS,
  SHIFT_IDS,
} from "@/features/identity/constants/identity-config";
import type { AreaRecord } from "@/features/identity/domain/area";
import type { DepartmentRecord } from "@/features/identity/domain/department";
import type { PermissionRecord } from "@/features/identity/domain/permission";
import type { PlantRecord } from "@/features/identity/domain/plant";
import type { RoleRecord } from "@/features/identity/domain/role";
import type { IdentitySessionRecord } from "@/features/identity/domain/session";
import type { ShiftRecord } from "@/features/identity/domain/shift";
import type { UserRecord } from "@/features/identity/domain/user";

const CREATED_AT = "2026-07-01T08:00:00.000Z";
const UPDATED_AT = "2026-07-15T04:00:00.000Z";

const ALL_PERMISSION_IDS = Object.values(PERMISSION_IDS);

function stamp<T extends { id: string }>(items: T[]): Array<T & { createdAt: string; updatedAt: string }> {
  return items.map((item) => ({
    ...item,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
  }));
}

export function seedPermissions(): PermissionRecord[] {
  return stamp([
    { id: PERMISSION_IDS.sessionCreate, code: PERMISSION_CODES.sessionCreate, description: "Create engineering sessions" },
    { id: PERMISSION_IDS.sessionSubmit, code: PERMISSION_CODES.sessionSubmit, description: "Submit engineering sessions" },
    { id: PERMISSION_IDS.sessionEdit, code: PERMISSION_CODES.sessionEdit, description: "Edit draft engineering sessions" },
    { id: PERMISSION_IDS.sessionApprove, code: PERMISSION_CODES.sessionApprove, description: "Approve submitted sessions" },
    { id: PERMISSION_IDS.sessionReject, code: PERMISSION_CODES.sessionReject, description: "Reject submitted sessions" },
    { id: PERMISSION_IDS.sessionClose, code: PERMISSION_CODES.sessionClose, description: "Close approved sessions" },
    { id: PERMISSION_IDS.assetRead, code: PERMISSION_CODES.assetRead, description: "Read asset records" },
    { id: PERMISSION_IDS.assetEdit, code: PERMISSION_CODES.assetEdit, description: "Edit asset records" },
    { id: PERMISSION_IDS.assetDelete, code: PERMISSION_CODES.assetDelete, description: "Delete asset records" },
    { id: PERMISSION_IDS.logsheetCreate, code: PERMISSION_CODES.logsheetCreate, description: "Create digital logsheets" },
    { id: PERMISSION_IDS.logsheetSubmit, code: PERMISSION_CODES.logsheetSubmit, description: "Submit digital logsheets" },
    { id: PERMISSION_IDS.reportExport, code: PERMISSION_CODES.reportExport, description: "Export engineering reports" },
    { id: PERMISSION_IDS.ruleEdit, code: PERMISSION_CODES.ruleEdit, description: "Edit engineering rules" },
    { id: PERMISSION_IDS.rulePublish, code: PERMISSION_CODES.rulePublish, description: "Publish engineering rules" },
    { id: PERMISSION_IDS.formulaPublish, code: PERMISSION_CODES.formulaPublish, description: "Publish engineering formulas" },
    { id: PERMISSION_IDS.knowledgePublish, code: PERMISSION_CODES.knowledgePublish, description: "Publish knowledge articles" },
    { id: PERMISSION_IDS.jarvisAsk, code: PERMISSION_CODES.jarvisAsk, description: "Query JARVIS assistant" },
    { id: PERMISSION_IDS.templatePublish, code: PERMISSION_CODES.templatePublish, description: "Publish logsheet templates" },
    { id: PERMISSION_IDS.auditRead, code: PERMISSION_CODES.auditRead, description: "Read audit trail records" },
    { id: PERMISSION_IDS.userManage, code: PERMISSION_CODES.userManage, description: "Manage user accounts and roles" },
  ]);
}

export function seedRoles(): RoleRecord[] {
  const supervisorPerms = [
    PERMISSION_IDS.sessionApprove,
    PERMISSION_IDS.sessionReject,
    PERMISSION_IDS.sessionClose,
    PERMISSION_IDS.sessionEdit,
    PERMISSION_IDS.assetRead,
    PERMISSION_IDS.logsheetCreate,
    PERMISSION_IDS.logsheetSubmit,
    PERMISSION_IDS.reportExport,
    PERMISSION_IDS.auditRead,
    PERMISSION_IDS.jarvisAsk,
  ];

  const operatorPerms = [
    PERMISSION_IDS.sessionCreate,
    PERMISSION_IDS.sessionSubmit,
    PERMISSION_IDS.sessionEdit,
    PERMISSION_IDS.logsheetCreate,
    PERMISSION_IDS.logsheetSubmit,
    PERMISSION_IDS.assetRead,
    PERMISSION_IDS.jarvisAsk,
  ];

  const managerPerms = [
    ...supervisorPerms,
    PERMISSION_IDS.sessionCreate,
    PERMISSION_IDS.sessionSubmit,
    PERMISSION_IDS.assetEdit,
    PERMISSION_IDS.ruleEdit,
    PERMISSION_IDS.rulePublish,
    PERMISSION_IDS.formulaPublish,
    PERMISSION_IDS.knowledgePublish,
    PERMISSION_IDS.templatePublish,
  ];

  const guestPerms = [PERMISSION_IDS.assetRead, PERMISSION_IDS.auditRead];

  return stamp([
    {
      id: ROLE_IDS.administrator,
      name: "Administrator",
      description: "Full platform administration access.",
      permissionIds: ALL_PERMISSION_IDS,
      parentRoleId: null,
      hierarchyLevel: 0,
    },
    {
      id: ROLE_IDS.engineeringManager,
      name: "Engineering Manager",
      description: "Manages engineering rules, formulas, and knowledge.",
      permissionIds: managerPerms,
      parentRoleId: ROLE_IDS.administrator,
      hierarchyLevel: 1,
    },
    {
      id: ROLE_IDS.engineeringSupervisor,
      name: "Engineering Supervisor",
      description: "Supervises engineering sessions and approvals.",
      permissionIds: supervisorPerms,
      parentRoleId: ROLE_IDS.engineeringManager,
      hierarchyLevel: 2,
    },
    {
      id: ROLE_IDS.operator,
      name: "Operator",
      description: "Creates and submits operator logsheets and sessions.",
      permissionIds: operatorPerms,
      parentRoleId: ROLE_IDS.engineeringSupervisor,
      hierarchyLevel: 3,
    },
    {
      id: ROLE_IDS.guest,
      name: "Guest",
      description: "Read-only access for observers.",
      permissionIds: guestPerms,
      parentRoleId: ROLE_IDS.operator,
      hierarchyLevel: 4,
    },
  ]);
}

export function seedPlants(): PlantRecord[] {
  return stamp([
    {
      id: PLANT_IDS.plantA,
      code: "PLT-A",
      name: "Plant A — Utility Boiler House",
      description: "Primary utility boiler plant.",
    },
  ]);
}

export function seedAreas(): AreaRecord[] {
  return stamp([
    {
      id: DEFAULT_AREA_ID,
      plantId: DEFAULT_PLANT_ID,
      code: "BH",
      name: "Boiler House",
      description: "Main boiler house area.",
    },
  ]);
}

export function seedShifts(): ShiftRecord[] {
  return stamp([
    {
      id: SHIFT_IDS.dayA,
      plantId: DEFAULT_PLANT_ID,
      code: "DAY-A",
      name: "Day Shift A",
      description: "Primary day shift.",
    },
    {
      id: SHIFT_IDS.dayB,
      plantId: DEFAULT_PLANT_ID,
      code: "DAY-B",
      name: "Day Shift B",
      description: "Secondary day shift.",
    },
    {
      id: SHIFT_IDS.nightA,
      plantId: DEFAULT_PLANT_ID,
      code: "NIGHT-A",
      name: "Night Shift A",
      description: "Primary night shift.",
    },
  ]);
}

export function seedDepartments(): DepartmentRecord[] {
  return stamp([
    {
      id: DEPARTMENT_IDS.operations,
      code: "OPS",
      name: "Operations",
      description: "Plant operations department.",
    },
    {
      id: DEPARTMENT_IDS.engineering,
      code: "ENG",
      name: "Engineering",
      description: "Engineering department.",
    },
    {
      id: DEPARTMENT_IDS.utility,
      code: "UTL",
      name: "Utility",
      description: "Utility support department.",
    },
  ]);
}

function userBase(
  partial: Omit<UserRecord, "createdAt" | "updatedAt" | "password" | "plantAccessIds" | "areaAccessIds"> & {
    password?: string;
    plantAccessIds?: string[];
    areaAccessIds?: string[];
  }
): UserRecord {
  return {
    ...partial,
    password: partial.password ?? MOCK_PASSWORDS.default,
    plantAccessIds: partial.plantAccessIds ?? [DEFAULT_PLANT_ID],
    areaAccessIds: partial.areaAccessIds ?? [DEFAULT_AREA_ID],
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
  };
}

export function seedUsers(): UserRecord[] {
  return [
    userBase({
      id: "user-admin-001",
      employeeId: "EMP-1001",
      username: "admin",
      fullName: "System Administrator",
      email: "admin@bupms.local",
      status: "active",
      defaultPlantId: DEFAULT_PLANT_ID,
      defaultAreaId: DEFAULT_AREA_ID,
      defaultShiftId: DEFAULT_SHIFT_ID,
      departmentId: DEPARTMENT_IDS.engineering,
      roleIds: [ROLE_IDS.administrator],
      password: MOCK_PASSWORDS.admin,
    }),
    userBase({
      id: "user-supervisor-001",
      employeeId: "EMP-2001",
      username: "supervisor",
      fullName: "Supervisor — Utility",
      email: "supervisor@bupms.local",
      status: "active",
      defaultPlantId: DEFAULT_PLANT_ID,
      defaultAreaId: DEFAULT_AREA_ID,
      defaultShiftId: DEFAULT_SHIFT_ID,
      departmentId: DEPARTMENT_IDS.utility,
      roleIds: [ROLE_IDS.engineeringSupervisor],
      password: MOCK_PASSWORDS.supervisor,
    }),
    userBase({
      id: "user-operator-001",
      employeeId: "EMP-3001",
      username: "operator",
      fullName: "Operator — Shift A",
      email: "operator@bupms.local",
      status: "active",
      defaultPlantId: DEFAULT_PLANT_ID,
      defaultAreaId: DEFAULT_AREA_ID,
      defaultShiftId: DEFAULT_SHIFT_ID,
      departmentId: DEPARTMENT_IDS.operations,
      roleIds: [ROLE_IDS.operator],
      password: MOCK_PASSWORDS.operator,
    }),
    userBase({
      id: "user-manager-001",
      employeeId: "EMP-4001",
      username: "engmanager",
      fullName: "Engineering Manager — Plant A",
      email: "engmanager@bupms.local",
      status: "active",
      defaultPlantId: DEFAULT_PLANT_ID,
      defaultAreaId: DEFAULT_AREA_ID,
      defaultShiftId: SHIFT_IDS.dayB,
      departmentId: DEPARTMENT_IDS.engineering,
      roleIds: [ROLE_IDS.engineeringManager],
      password: MOCK_PASSWORDS.manager,
    }),
    userBase({
      id: "user-guest-001",
      employeeId: "EMP-5001",
      username: "guest",
      fullName: "Guest Observer",
      email: "guest@bupms.local",
      status: "inactive",
      defaultPlantId: DEFAULT_PLANT_ID,
      defaultAreaId: DEFAULT_AREA_ID,
      defaultShiftId: DEFAULT_SHIFT_ID,
      departmentId: DEPARTMENT_IDS.operations,
      roleIds: [ROLE_IDS.guest],
      password: MOCK_PASSWORDS.guest,
    }),
  ];
}

export function seedSessions(): IdentitySessionRecord[] {
  return [];
}

export type IdentityStoreData = {
  users: UserRecord[];
  roles: RoleRecord[];
  permissions: PermissionRecord[];
  plants: PlantRecord[];
  areas: AreaRecord[];
  shifts: ShiftRecord[];
  departments: DepartmentRecord[];
  sessions: IdentitySessionRecord[];
};

export function seedIdentityStore(): IdentityStoreData {
  return {
    users: seedUsers(),
    roles: seedRoles(),
    permissions: seedPermissions(),
    plants: seedPlants(),
    areas: seedAreas(),
    shifts: seedShifts(),
    departments: seedDepartments(),
    sessions: seedSessions(),
  };
}

/** Maps legacy defaultShift label to shift id. */
export function resolveShiftId(defaultShift?: string, fallback: string = DEFAULT_SHIFT_ID): string {
  if (!defaultShift) return fallback;

  const normalized = defaultShift.trim().toLowerCase();
  if (normalized.includes("day shift b")) return SHIFT_IDS.dayB;
  if (normalized.includes("night")) return SHIFT_IDS.nightA;
  if (normalized.includes("day shift a") || normalized.includes("day shift")) return SHIFT_IDS.dayA;
  return fallback;
}

/** Maps shift id to legacy label for backward compatibility. */
export function resolveShiftLabel(shiftId: string): string {
  switch (shiftId) {
    case SHIFT_IDS.dayB:
      return "Day Shift B";
    case SHIFT_IDS.nightA:
      return "Night Shift A";
    case SHIFT_IDS.dayA:
    default:
      return "Day Shift A";
  }
}

export function sanitizeUserForPublic(user: UserRecord): UserRecord {
  const { password: _password, ...safeUser } = user;
  return safeUser as UserRecord;
}

export function toLegacyUser(user: UserRecord): UserRecord & { defaultShift: string } {
  return {
    ...sanitizeUserForPublic(user),
    defaultShift: resolveShiftLabel(user.defaultShiftId),
  };
}
