import type { AuthPermissionCode } from "@/features/auth/constants/permissions";
import type { AuthRoleId } from "@/features/auth/constants/roles";
import type { UserStatus } from "@/features/identity/types";

export type ThemePreference = "light" | "dark" | "system";

export type NotificationPreference = {
  email: boolean;
  inApp: boolean;
  shiftHandover: boolean;
};

export type UserPreferences = {
  language: string;
  timezone: string;
  theme: ThemePreference;
  notifications: NotificationPreference;
};

export type AuthUser = {
  id: string;
  employeeId: string;
  username: string;
  fullName: string;
  email: string;
  status: UserStatus;
  roleId: AuthRoleId;
  roleName: string;
  identityRoleIds: string[];
  departmentId: string;
  departmentName: string;
  plantId: string;
  plantName: string;
  areaId: string;
  areaName: string;
  shiftId: string;
  shiftName: string;
  avatarUrl: string;
  lastLoginAt: string | null;
  permissions: AuthPermissionCode[];
  preferences: UserPreferences;
};

export type AuthSession = {
  id: string;
  userId: string;
  expiresAt: string;
  rememberMe: boolean;
  user: AuthUser;
};

export type LoginFormValues = {
  identifier: string;
  password: string;
  rememberMe: boolean;
  loginMode: "username" | "email";
};

export type LoginFormErrors = Partial<Record<keyof LoginFormValues, string>>;

export type LoginInput = {
  identifier: string;
  password: string;
  rememberMe?: boolean;
};

export type AuthContextValue = {
  session: AuthSession | null;
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
  hasPermission: (permission: AuthPermissionCode) => boolean;
  hasRole: (roleId: AuthRoleId) => boolean;
};

export type CreateUserFormValues = {
  employeeId: string;
  username: string;
  fullName: string;
  email: string;
  password: string;
  roleId: AuthRoleId;
  departmentId: string;
  plantId: string;
  areaId: string;
  shiftId: string;
  status: UserStatus;
};

export type UpdateProfileFormValues = {
  fullName: string;
  email: string;
  avatarUrl?: string;
};

export type ChangePasswordFormValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type AccountSettingsFormValues = {
  language: string;
  timezone: string;
  theme: ThemePreference;
  notifications: NotificationPreference;
};
