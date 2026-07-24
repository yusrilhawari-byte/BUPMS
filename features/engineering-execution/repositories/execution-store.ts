import { EXECUTION_STORAGE_KEY } from "@/features/engineering-execution/constants";
import type {
  EngineeringExecution,
  ExecutionStoreSnapshot,
} from "@/features/engineering-execution/types";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

export class ExecutionStoreManager {
  private initialized = false;

  readonly executions = new MemoryRepository<EngineeringExecution>();

  initialize(): ExecutionStoreSnapshot {
    if (this.initialized && this.executions.count() > 0) {
      return this.snapshot();
    }

    const stored = this.loadFromStorage();
    if (stored) {
      this.executions.seed(stored.executions ?? []);
    }

    this.initialized = true;
    return this.snapshot();
  }

  snapshot(): ExecutionStoreSnapshot {
    return { executions: this.executions.snapshot() };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(EXECUTION_STORAGE_KEY, JSON.stringify(this.snapshot()));
  }

  private loadFromStorage(): ExecutionStoreSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(EXECUTION_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as ExecutionStoreSnapshot;
    } catch {
      return null;
    }
  }
}

let storeInstance: ExecutionStoreManager | null = null;

export function getExecutionStore(): ExecutionStoreManager {
  if (!storeInstance) {
    storeInstance = new ExecutionStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
