import type { PermissionRecord } from "@/features/identity/domain/permission";
import type { RoleRecord } from "@/features/identity/domain/role";
import type { UserRecord } from "@/features/identity/domain/user";
import type { IdentityStoreData } from "@/features/identity/repository/identity-store";
import { getIdentityStore } from "@/features/identity/repository/identity-store";

export type IdentityStore = IdentityStoreData;

/**
 * Backward-compatible identity repository facade over Core SDK store.
 */
export interface IdentityRepository {
  findAllUsers(): UserRecord[];
  findUserById(id: string): UserRecord | null;
  findUserByUsername(username: string): UserRecord | null;
  saveUser(user: UserRecord): UserRecord;

  findAllRoles(): RoleRecord[];
  findRoleById(id: string): RoleRecord | null;

  findAllPermissions(): PermissionRecord[];
  findPermissionById(id: string): PermissionRecord | null;
  findPermissionByCode(code: string): PermissionRecord | null;
}

export class MockIdentityRepository implements IdentityRepository {
  private readonly store = getIdentityStore();

  findAllUsers(): UserRecord[] {
    return this.store.users.findAll();
  }

  findUserById(id: string): UserRecord | null {
    return this.store.users.findById(id);
  }

  findUserByUsername(username: string): UserRecord | null {
    const normalized = username.trim().toLowerCase();
    return (
      this.store.users
        .findAll()
        .find((user) => user.username.toLowerCase() === normalized) ?? null
    );
  }

  saveUser(user: UserRecord): UserRecord {
    if (this.store.users.exists(user.id)) {
      this.store.users.update(user);
    } else {
      this.store.users.create(user);
    }
    this.store.persist();
    return user;
  }

  findAllRoles(): RoleRecord[] {
    return this.store.roles.findAll();
  }

  findRoleById(id: string): RoleRecord | null {
    return this.store.roles.findById(id);
  }

  findAllPermissions(): PermissionRecord[] {
    return this.store.permissions.findAll();
  }

  findPermissionById(id: string): PermissionRecord | null {
    return this.store.permissions.findById(id);
  }

  findPermissionByCode(code: string): PermissionRecord | null {
    return (
      this.store.permissions.findAll().find((permission) => permission.code === code) ?? null
    );
  }
}

let repositoryInstance: IdentityRepository | null = null;

export function getIdentityRepository(): IdentityRepository {
  if (!repositoryInstance) {
    repositoryInstance = new MockIdentityRepository();
  }
  return repositoryInstance;
}
