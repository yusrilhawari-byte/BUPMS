import { OBSERVATION_STORAGE_KEY } from "@/features/engineering-observation/constants";
import type {
  EngineeringObservation,
  ObservationSession,
  ObservationStoreSnapshot,
} from "@/features/engineering-observation/types";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

export class ObservationStoreManager {
  private initialized = false;

  readonly observations = new MemoryRepository<EngineeringObservation>();
  readonly sessions = new MemoryRepository<ObservationSession>();

  initialize(): ObservationStoreSnapshot {
    if (this.initialized && this.observations.count() > 0) {
      return this.snapshot();
    }

    const stored = this.loadFromStorage();
    if (stored) {
      this.observations.seed(stored.observations ?? []);
      this.sessions.seed(stored.sessions ?? []);
    }

    this.initialized = true;
    return this.snapshot();
  }

  snapshot(): ObservationStoreSnapshot {
    return {
      observations: this.observations.snapshot(),
      sessions: this.sessions.snapshot(),
    };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(OBSERVATION_STORAGE_KEY, JSON.stringify(this.snapshot()));
  }

  private loadFromStorage(): ObservationStoreSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(OBSERVATION_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as ObservationStoreSnapshot;
    } catch {
      return null;
    }
  }
}

let storeInstance: ObservationStoreManager | null = null;

export function getObservationStore(): ObservationStoreManager {
  if (!storeInstance) {
    storeInstance = new ObservationStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
