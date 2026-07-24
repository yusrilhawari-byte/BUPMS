import { buildLiveDashboardReport } from "@/features/live-dashboard/builders/dashboard.builder";
import {
  markFingerprintCurrent,
  resetRefreshFingerprint,
} from "@/features/live-dashboard/refresh/refresh-detector";
import {
  startRefreshPolling,
  stopRefreshPolling,
  subscribeRefresh,
} from "@/features/live-dashboard/refresh/refresh-engine";
import type { RefreshCallback } from "@/features/live-dashboard/refresh/refresh-engine";

export class DashboardRuntime {
  private running = false;

  start(onRefresh: RefreshCallback): () => void {
    if (!this.running) {
      resetRefreshFingerprint();
      markFingerprintCurrent();
      startRefreshPolling();
      this.running = true;
    }
    return subscribeRefresh(onRefresh);
  }

  stop(): void {
    stopRefreshPolling();
    this.running = false;
  }

  build(): ReturnType<typeof buildLiveDashboardReport> {
    return buildLiveDashboardReport({ refreshSource: "runtime" });
  }

  isRunning(): boolean {
    return this.running;
  }
}

export const dashboardRuntime = new DashboardRuntime();
