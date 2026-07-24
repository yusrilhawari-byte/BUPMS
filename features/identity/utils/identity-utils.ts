import { ROLE_NAMES } from "@/features/identity/constants/identity-config";
import type { UserRecord } from "@/features/identity/domain/user";
import type { PermissionRecord } from "@/features/identity/domain/permission";
import type { RoleRecord } from "@/features/identity/domain/role";
import type { UserStatus } from "@/features/identity/types";

export function generateUserDisplayName(user: Pick<UserRecord, "fullName" | "username">): string {
  return user.fullName.trim() || user.username;
}

export function isUserActive(status: UserStatus): boolean {
  return status === "active";
}

export function formatRole(role: Pick<RoleRecord, "name">): string {
  return role.name;
}

export function formatPermission(permission: Pick<PermissionRecord, "code" | "description">): string {
  return `${permission.code} — ${permission.description}`;
}

export function formatRoleById(roleId: string): string {
  return ROLE_NAMES[roleId as keyof typeof ROLE_NAMES] ?? roleId;
}

export function generateUserId(): string {
  return `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function normalizeUsername(username: string): string {
  return username.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
