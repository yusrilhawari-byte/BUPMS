import { SNAPSHOT_STORAGE_KEY } from "@/features/engineering-snapshot/constants";
import type {
  EngineeringSnapshot,
  SnapshotStoreSnapshot,
} from "@/features/engineering-snapshot/types";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

export class SnapshotStoreManager {
  private initialized = false;

  readonly snapshots = new MemoryRepository<EngineeringSnapshot>();

  initialize(): SnapshotStoreSnapshot {
    if (this.initialized && this.snapshots.count() > 0) {
      return this.snapshot();
    }

    const stored = this.loadFromStorage();
    if (stored) {
      this.snapshots.seed(stored.snapshots ?? []);
    }

    this.initialized = true;
    return this.snapshot();
  }

  snapshot(): SnapshotStoreSnapshot {
    return { snapshots: this.snapshots.snapshot() };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(SNAPSHOT_STORAGE_KEY, JSON.stringify(this.snapshot()));
  }

  private loadFromStorage(): SnapshotStoreSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(SNAPSHOT_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as SnapshotStoreSnapshot;
    } catch {
      return null;
    }
  }
}

let storeInstance: SnapshotStoreManager | null = null;

export function getSnapshotStore(): SnapshotStoreManager {
  if (!storeInstance) {
    storeInstance = new SnapshotStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
