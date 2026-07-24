import {
  AUTH_ROLE_IDS,
  AUTH_ROLE_TO_IDENTITY,
  type AuthRoleId,
} from "@/features/auth/constants/roles";
import {
  DEFAULT_AVATAR_PATH,
  DEFAULT_LOCALE,
  DEFAULT_THEME,
  DEFAULT_TIMEZONE,
} from "@/features/auth/constants/session";
import type { AuthUser, UserPreferences } from "@/features/auth/types";
import { getRoleName, getRolePermissions, resolveAuthRoleId } from "@/features/auth/utils/permissions";
import type { UserRecord } from "@/features/identity/domain/user";
import { getIdentityStore } from "@/features/identity/repository/identity-store";
import { resolveShiftLabel } from "@/features/identity/seeds/identity-seed";

const preferencesStore = new Map<string, UserPreferences>();

function defaultPreferences(): UserPreferences {
  return {
    language: DEFAULT_LOCALE,
    timezone: DEFAULT_TIMEZONE,
    theme: DEFAULT_THEME,
    notifications: {
      email: true,
      inApp: true,
      shiftHandover: true,
    },
  };
}

export function getUserPreferences(userId: string): UserPreferences {
  return preferencesStore.get(userId) ?? defaultPreferences();
}

export function setUserPreferences(
  userId: string,
  preferences: UserPreferences
): UserPreferences {
  preferencesStore.set(userId, preferences);
  return preferences;
}

export function buildAuthUser(user: UserRecord, lastLoginAt: string | null = null): AuthUser {
  const store = getIdentityStore();
  const roleId = resolveAuthRoleId(user.roleIds);
  const department = store.departments.findById(user.departmentId);
  const plant = store.plants.findById(user.defaultPlantId);
  const area = store.areas.findById(user.defaultAreaId);

  return {
    id: user.id,
    employeeId: user.employeeId,
    username: user.username,
    fullName: user.fullName,
    email: user.email,
    status: user.status,
    roleId,
    roleName: getRoleName(roleId),
    identityRoleIds: user.roleIds,
    departmentId: user.departmentId,
    departmentName: department?.name ?? "—",
    plantId: user.defaultPlantId,
    plantName: plant?.name ?? "—",
    areaId: user.defaultAreaId,
    areaName: area?.name ?? "—",
    shiftId: user.defaultShiftId,
    shiftName: resolveShiftLabel(user.defaultShiftId),
    avatarUrl: DEFAULT_AVATAR_PATH,
    lastLoginAt,
    permissions: getRolePermissions(roleId),
    preferences: getUserPreferences(user.id),
  };
}

export function authRoleToIdentityRoleIds(roleId: AuthRoleId): string[] {
  return [AUTH_ROLE_TO_IDENTITY[roleId]];
}

export function isAdministrator(roleId: AuthRoleId): boolean {
  return roleId === AUTH_ROLE_IDS.administrator;
}
