import { APPROVAL_STORAGE_KEY } from "@/features/engineering-approval/constants";
import type {
  ApprovalStoreSnapshot,
  EngineeringApprovalReport,
} from "@/features/engineering-approval/types";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

export class ApprovalStoreManager {
  private initialized = false;

  readonly approvals = new MemoryRepository<EngineeringApprovalReport>();

  initialize(): ApprovalStoreSnapshot {
    if (this.initialized && this.approvals.count() > 0) {
      return this.snapshot();
    }

    const stored = this.loadFromStorage();
    if (stored) {
      this.approvals.seed(stored.approvals ?? []);
    }

    this.initialized = true;
    return this.snapshot();
  }

  snapshot(): ApprovalStoreSnapshot {
    return { approvals: this.approvals.snapshot() };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(APPROVAL_STORAGE_KEY, JSON.stringify(this.snapshot()));
  }

  private loadFromStorage(): ApprovalStoreSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(APPROVAL_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as ApprovalStoreSnapshot;
    } catch {
      return null;
    }
  }
}

let storeInstance: ApprovalStoreManager | null = null;

export function getApprovalStore(): ApprovalStoreManager {
  if (!storeInstance) {
    storeInstance = new ApprovalStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
