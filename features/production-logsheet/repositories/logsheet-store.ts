import { LOGSHEET_STORAGE_KEY } from "@/features/production-logsheet/constants";
import type {
  InspectionMission,
  LogsheetStoreSnapshot,
} from "@/features/production-logsheet/types";
import type { InspectionRoute } from "@/features/production-logsheet/types/route";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

const EMPTY_SNAPSHOT: LogsheetStoreSnapshot = { missions: [], routes: [] };

export class LogsheetStoreManager {
  private initialized = false;

  readonly missions = new MemoryRepository<InspectionMission>();
  readonly routes = new MemoryRepository<InspectionRoute>();

  initialize(): LogsheetStoreSnapshot {
    if (this.initialized && (this.missions.count() > 0 || this.routes.count() > 0)) {
      return this.snapshot();
    }

    const stored = this.loadFromStorage();
    if (stored) {
      this.missions.seed(stored.missions ?? []);
      this.routes.seed(stored.routes ?? []);
    }

    this.initialized = true;
    return this.snapshot();
  }

  seed(data: LogsheetStoreSnapshot): void {
    this.missions.seed(data.missions);
    this.routes.seed(data.routes ?? []);
    this.initialized = true;
  }

  snapshot(): LogsheetStoreSnapshot {
    return {
      missions: this.missions.snapshot(),
      routes: this.routes.snapshot(),
    };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(LOGSHEET_STORAGE_KEY, JSON.stringify(this.snapshot()));
  }

  private loadFromStorage(): LogsheetStoreSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(LOGSHEET_STORAGE_KEY);
      if (!raw) {
        const legacy = localStorage.getItem("bupms-production-logsheet-v1");
        if (legacy) {
          const parsed = JSON.parse(legacy) as { missions?: InspectionMission[] };
          return { missions: parsed.missions ?? [], routes: [] };
        }
        return null;
      }
      const parsed = JSON.parse(raw) as Partial<LogsheetStoreSnapshot>;
      return {
        missions: parsed.missions ?? [],
        routes: parsed.routes ?? [],
      };
    } catch {
      return EMPTY_SNAPSHOT;
    }
  }
}

let storeInstance: LogsheetStoreManager | null = null;

export function getLogsheetStore(): LogsheetStoreManager {
  if (!storeInstance) {
    storeInstance = new LogsheetStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
