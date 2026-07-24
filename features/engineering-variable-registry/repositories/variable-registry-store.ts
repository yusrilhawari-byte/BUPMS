import { EVR_STORAGE_KEY } from "@/features/engineering-variable-registry/constants";
import { buildBoilerVariableLibrary } from "@/features/engineering-variable-registry/registry";
import { resolveCollectionStrategy } from "@/features/engineering-variable-registry/registry/collection-strategy-presets";
import type {
  EngineeringVariableRecord,
  VariableRegistrySnapshot,
} from "@/features/engineering-variable-registry/types";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

export function normalizeVariableRecord(
  record: EngineeringVariableRecord
): EngineeringVariableRecord {
  if (record.collectionStrategy) {
    return record;
  }
  return {
    ...record,
    collectionStrategy: resolveCollectionStrategy(record),
  };
}

export function seedVariableRegistry(): VariableRegistrySnapshot {
  return {
    variables: buildBoilerVariableLibrary(),
  };
}

export class VariableRegistryStoreManager {
  private initialized = false;

  readonly variables = new MemoryRepository<EngineeringVariableRecord>();

  initialize(): VariableRegistrySnapshot {
    if (this.initialized && this.variables.count() > 0) {
      return this.snapshot();
    }

    const stored = this.loadFromStorage();
    const raw = stored ?? seedVariableRegistry();
    const data: VariableRegistrySnapshot = {
      variables: raw.variables.map(normalizeVariableRecord),
    };
    this.seed(data);
    this.initialized = true;

    if (!stored) {
      this.persist();
    }

    return data;
  }

  seed(data: VariableRegistrySnapshot): void {
    this.variables.seed(data.variables.map(normalizeVariableRecord));
    this.initialized = true;
  }

  snapshot(): VariableRegistrySnapshot {
    return { variables: this.variables.snapshot() };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(EVR_STORAGE_KEY, JSON.stringify(this.snapshot()));
    } catch {
      // memory only
    }
  }

  private loadFromStorage(): VariableRegistrySnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(EVR_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as VariableRegistrySnapshot;
    } catch {
      return null;
    }
  }
}

let storeInstance: VariableRegistryStoreManager | null = null;

export function getVariableRegistryStore(): VariableRegistryStoreManager {
  if (!storeInstance) {
    storeInstance = new VariableRegistryStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
