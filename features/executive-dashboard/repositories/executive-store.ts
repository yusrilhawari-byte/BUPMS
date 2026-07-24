import { EXECUTIVE_STORAGE_KEY } from "@/features/executive-dashboard/constants";
import type {
  ExecutiveDashboardReport,
  ExecutiveStoreSnapshot,
} from "@/features/executive-dashboard/types";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

export class ExecutiveStoreManager {
  private initialized = false;

  readonly dashboards = new MemoryRepository<ExecutiveDashboardReport>();

  initialize(): ExecutiveStoreSnapshot {
    if (this.initialized && this.dashboards.count() > 0) {
      return this.snapshot();
    }

    const stored = this.loadFromStorage();
    if (stored) {
      this.dashboards.seed(stored.dashboards ?? []);
    }

    this.initialized = true;
    return this.snapshot();
  }

  snapshot(): ExecutiveStoreSnapshot {
    return { dashboards: this.dashboards.snapshot() };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(EXECUTIVE_STORAGE_KEY, JSON.stringify(this.snapshot()));
  }

  private loadFromStorage(): ExecutiveStoreSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(EXECUTIVE_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as ExecutiveStoreSnapshot;
    } catch {
      return null;
    }
  }
}

let storeInstance: ExecutiveStoreManager | null = null;

export function getExecutiveStore(): ExecutiveStoreManager {
  if (!storeInstance) {
    storeInstance = new ExecutiveStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
