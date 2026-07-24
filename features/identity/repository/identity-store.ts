import { IDENTITY_STORAGE_KEY } from "@/features/identity/constants/identity-config";
import type { AreaRecord } from "@/features/identity/domain/area";
import type { DepartmentRecord } from "@/features/identity/domain/department";
import type { PermissionRecord } from "@/features/identity/domain/permission";
import type { PlantRecord } from "@/features/identity/domain/plant";
import type { RoleRecord } from "@/features/identity/domain/role";
import type { IdentitySessionRecord } from "@/features/identity/domain/session";
import type { ShiftRecord } from "@/features/identity/domain/shift";
import type { UserRecord } from "@/features/identity/domain/user";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";
import {
  seedIdentityStore,
  type IdentityStoreData,
} from "@/features/identity/seeds/identity-seed";

/**
 * Central identity data store with MemoryRepository instances per entity.
 */
export class IdentityStoreManager {
  private initialized = false;

  readonly users = new MemoryRepository<UserRecord>();

  readonly roles = new MemoryRepository<RoleRecord>();

  readonly permissions = new MemoryRepository<PermissionRecord>();

  readonly plants = new MemoryRepository<PlantRecord>();

  readonly areas = new MemoryRepository<AreaRecord>();

  readonly shifts = new MemoryRepository<ShiftRecord>();

  readonly departments = new MemoryRepository<DepartmentRecord>();

  readonly sessions = new MemoryRepository<IdentitySessionRecord>();

  initialize(): IdentityStoreData {
    if (this.initialized && this.users.count() > 0) {
      return this.snapshot();
    }

    const stored = this.loadFromStorage();
    const data = stored ?? seedIdentityStore();
    this.seed(data);
    this.initialized = true;

    if (!stored) {
      this.persist();
    }

    return data;
  }

  seed(data: IdentityStoreData): void {
    this.users.seed(data.users);
    this.roles.seed(data.roles);
    this.permissions.seed(data.permissions);
    this.plants.seed(data.plants);
    this.areas.seed(data.areas);
    this.shifts.seed(data.shifts);
    this.departments.seed(data.departments);
    this.sessions.seed(data.sessions);
    this.initialized = true;
  }

  snapshot(): IdentityStoreData {
    return {
      users: this.users.snapshot(),
      roles: this.roles.snapshot(),
      permissions: this.permissions.snapshot(),
      plants: this.plants.snapshot(),
      areas: this.areas.snapshot(),
      shifts: this.shifts.snapshot(),
      departments: this.departments.snapshot(),
      sessions: this.sessions.snapshot(),
    };
  }

  persist(): void {
    if (typeof window === "undefined") return;

    try {
      window.localStorage.setItem(IDENTITY_STORAGE_KEY, JSON.stringify(this.snapshot()));
    } catch {
      // memory only
    }
  }

  private loadFromStorage(): IdentityStoreData | null {
    if (typeof window === "undefined") return null;

    try {
      const raw = window.localStorage.getItem(IDENTITY_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as IdentityStoreData;
    } catch {
      return null;
    }
  }
}

let storeInstance: IdentityStoreManager | null = null;

export function getIdentityStore(): IdentityStoreManager {
  if (!storeInstance) {
    storeInstance = new IdentityStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}

export type { IdentityStoreData };

export type IdentityStore = IdentityStoreData;
