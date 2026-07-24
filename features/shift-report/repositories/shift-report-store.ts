import { SHIFT_REPORT_STORAGE_KEY } from "@/features/shift-report/constants";
import type {
  EngineeringShiftReport,
  ShiftReportStoreSnapshot,
} from "@/features/shift-report/types";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

export class ShiftReportStoreManager {
  private initialized = false;

  readonly reports = new MemoryRepository<EngineeringShiftReport>();

  initialize(): ShiftReportStoreSnapshot {
    if (this.initialized && this.reports.count() > 0) {
      return this.snapshot();
    }

    const stored = this.loadFromStorage();
    if (stored) {
      this.reports.seed(stored.reports ?? []);
    }

    this.initialized = true;
    return this.snapshot();
  }

  snapshot(): ShiftReportStoreSnapshot {
    return { reports: this.reports.snapshot() };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(SHIFT_REPORT_STORAGE_KEY, JSON.stringify(this.snapshot()));
  }

  private loadFromStorage(): ShiftReportStoreSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(SHIFT_REPORT_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as ShiftReportStoreSnapshot;
    } catch {
      return null;
    }
  }
}

let storeInstance: ShiftReportStoreManager | null = null;

export function getShiftReportStore(): ShiftReportStoreManager {
  if (!storeInstance) {
    storeInstance = new ShiftReportStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
