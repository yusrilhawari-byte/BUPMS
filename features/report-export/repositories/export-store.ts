import { EXPORT_STORAGE_KEY } from "@/features/report-export/constants";
import type { ExportPackage, ExportStoreSnapshot } from "@/features/report-export/types";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

export class ExportStoreManager {
  private initialized = false;

  readonly exports = new MemoryRepository<ExportPackage>();

  initialize(): ExportStoreSnapshot {
    if (this.initialized && this.exports.count() > 0) {
      return this.snapshot();
    }

    const stored = this.loadFromStorage();
    if (stored) {
      this.exports.seed(stored.exports ?? []);
    }

    this.initialized = true;
    return this.snapshot();
  }

  snapshot(): ExportStoreSnapshot {
    return { exports: this.exports.snapshot() };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(EXPORT_STORAGE_KEY, JSON.stringify(this.snapshot()));
  }

  private loadFromStorage(): ExportStoreSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(EXPORT_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as ExportStoreSnapshot;
    } catch {
      return null;
    }
  }
}

let storeInstance: ExportStoreManager | null = null;

export function getExportStore(): ExportStoreManager {
  if (!storeInstance) {
    storeInstance = new ExportStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
