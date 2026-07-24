import { DASHBOARD_STORAGE_KEY } from "@/features/live-dashboard/constants";
import type {
  DashboardStoreSnapshot,
  LiveDashboardReport,
} from "@/features/live-dashboard/types";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

export class DashboardStoreManager {
  private initialized = false;

  readonly dashboards = new MemoryRepository<LiveDashboardReport>();

  initialize(): DashboardStoreSnapshot {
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

  snapshot(): DashboardStoreSnapshot {
    return { dashboards: this.dashboards.snapshot() };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(DASHBOARD_STORAGE_KEY, JSON.stringify(this.snapshot()));
  }

  private loadFromStorage(): DashboardStoreSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(DASHBOARD_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as DashboardStoreSnapshot;
    } catch {
      return null;
    }
  }
}

let storeInstance: DashboardStoreManager | null = null;

export function getDashboardStore(): DashboardStoreManager {
  if (!storeInstance) {
    storeInstance = new DashboardStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
