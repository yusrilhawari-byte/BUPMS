import type { Result } from "@/lib/core/application/result";
import type { User } from "@/features/identity/domain/user";

export type UserStatus = "active" | "inactive" | "deactivated";

/** Backward-compatible alias for Core SDK Result. */
export type ApplicationResult<T> = Result<T>;

export type CreateUserInput = {
  employeeId: string;
  username: string;
  fullName: string;
  email: string;
  defaultPlantId: string;
  defaultAreaId: string;
  defaultShift?: string;
  defaultShiftId?: string;
  departmentId?: string;
  plantAccessIds?: string[];
  areaAccessIds?: string[];
  roleIds: string[];
  status?: UserStatus;
  password?: string;
};

export type UpdateUserInput = {
  userId: string;
  employeeId?: string;
  username?: string;
  fullName?: string;
  email?: string;
  defaultPlantId?: string;
  defaultAreaId?: string;
  defaultShift?: string;
  defaultShiftId?: string;
  departmentId?: string;
  plantAccessIds?: string[];
  areaAccessIds?: string[];
  roleIds?: string[];
  status?: UserStatus;
};

export type DeactivateUserInput = {
  userId: string;
  reason?: string;
};

export type ActivateUserInput = {
  userId: string;
  reason?: string;
};

export type AssignRoleInput = {
  userId: string;
  roleId: string;
};

export type RemoveRoleInput = {
  userId: string;
  roleId: string;
};

export type ChangePlantInput = {
  userId: string;
  plantId: string;
};

export type ChangeDepartmentInput = {
  userId: string;
  departmentId: string;
};

export type UserListFilter = {
  status?: UserStatus | "all";
  roleId?: string;
  query?: string;
};

export type UserListSort = "updated-desc" | "updated-asc" | "name-asc" | "name-desc";

export type UserListResult = {
  users: User[];
  total: number;
};

export type SignInInput = {
  username: string;
  password: string;
  rememberMe?: boolean;
};
