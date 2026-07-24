export { createUser } from "./application/create-user";
export { updateUser } from "./application/update-user";
export { deactivateUser } from "./application/deactivate-user";
export { activateUser } from "./application/activate-user";
export { assignRole } from "./application/assign-role";
export { removeRole } from "./application/remove-role";
export { changePlant } from "./application/change-plant";
export { changeDepartment } from "./application/change-department";
export { loadUser } from "./application/load-user";
export { listUsers } from "./application/list-users";
export {
  authenticate,
  signIn,
  signOut,
  currentUser,
  refreshSession,
} from "./application/authenticate";

export type { User, UserRecord, UserEntity } from "./domain/user";
export type { Role, RoleRecord, RoleEntity, RoleWithPermissions } from "./domain/role";
export type { Permission, PermissionRecord, PermissionEntity } from "./domain/permission";
export type { Plant, PlantRecord, PlantEntity } from "./domain/plant";
export type { Area, AreaRecord, AreaEntity } from "./domain/area";
export type { Shift, ShiftRecord, ShiftEntity } from "./domain/shift";
export type { Department, DepartmentRecord, DepartmentEntity } from "./domain/department";
export type { IdentitySession, IdentitySessionRecord, IdentitySessionEntity } from "./domain/session";

export {
  IdentityDomainEvent,
  UserCreatedEvent,
  UserUpdatedEvent,
  UserDeactivatedEvent,
  UserActivatedEvent,
  RoleAssignedEvent,
  RoleRemovedEvent,
  PlantChangedEvent,
  DepartmentChangedEvent,
  UserSignedInEvent,
  UserSignedOutEvent,
  SessionRefreshedEvent,
} from "./domain/identity-events";

export { identityService, IdentityService, createEmptyUser, sanitizeUserForPublic } from "./services/identity-service";
export { permissionEngine, PermissionEngine } from "./services/permission-engine";
export { sessionEngine, SessionEngine } from "./services/session-engine";
export { authenticationService, AuthenticationService } from "./services/authentication-service";
export { identityAuditService, IdentityAuditService } from "./services/identity-audit-service";

export type { IdentityRepository, IdentityStore } from "./repository/mock-identity-repository";
export {
  getIdentityRepository,
  MockIdentityRepository,
} from "./repository/mock-identity-repository";
export { getIdentityStore, IdentityStoreManager } from "./repository/identity-store";

export { useIdentity } from "./hooks/use-identity";

export {
  IDENTITY_STORAGE_KEY,
  IDENTITY_SESSION_STORAGE_KEY,
  DEFAULT_USER_STATUS,
  DEFAULT_ROLE_ID,
  ROLE_IDS,
  ROLE_NAMES,
  ROLE_PRIORITY,
  PERMISSION_CODES,
  PERMISSION_IDS,
  PLANT_IDS,
  DEFAULT_PLANT_ID,
  DEFAULT_AREA_ID,
  SHIFT_IDS,
  DEFAULT_SHIFT_ID,
  DEFAULT_SHIFT,
  DEPARTMENT_IDS,
  DEFAULT_DEPARTMENT_ID,
  DEMO_CURRENT_USER_ID,
  SYSTEM_ACTOR_ID,
  SESSION_TIMEOUT_MS,
  REMEMBER_ME_TIMEOUT_MS,
  MOCK_PASSWORDS,
  IDENTITY_EVENT_NAMES,
} from "./constants/identity-config";

export {
  generateUserDisplayName,
  isUserActive,
  formatRole,
  formatPermission,
  formatRoleById,
  generateUserId,
  normalizeUsername,
  isValidEmail,
} from "./utils/identity-utils";

export { seedIdentityStore, toLegacyUser, resolveShiftId, resolveShiftLabel } from "./seeds/identity-seed";

export type {
  UserStatus,
  ApplicationResult,
  CreateUserInput,
  UpdateUserInput,
  DeactivateUserInput,
  ActivateUserInput,
  AssignRoleInput,
  RemoveRoleInput,
  ChangePlantInput,
  ChangeDepartmentInput,
  UserListFilter,
  UserListSort,
  UserListResult,
  SignInInput,
} from "./types";

export type { Result } from "@/lib/core/application/result";
