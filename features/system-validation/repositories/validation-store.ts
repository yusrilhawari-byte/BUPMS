import { VALIDATION_STORAGE_KEY } from "@/features/system-validation/constants";
import type {
  SystemValidationReport,
  ValidationStoreSnapshot,
} from "@/features/system-validation/types";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

export class ValidationStoreManager {
  private initialized = false;

  readonly reports = new MemoryRepository<SystemValidationReport>();

  initialize(): ValidationStoreSnapshot {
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

  snapshot(): ValidationStoreSnapshot {
    return { reports: this.reports.snapshot() };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(VALIDATION_STORAGE_KEY, JSON.stringify(this.snapshot()));
  }

  private loadFromStorage(): ValidationStoreSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(VALIDATION_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as ValidationStoreSnapshot;
    } catch {
      return null;
    }
  }
}

let storeInstance: ValidationStoreManager | null = null;

export function getValidationStore(): ValidationStoreManager {
  if (!storeInstance) {
    storeInstance = new ValidationStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
