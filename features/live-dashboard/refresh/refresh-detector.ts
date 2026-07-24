import {
  computeRefreshFingerprint,
  fingerprintsChanged,
} from "@/features/live-dashboard/collectors/dashboard-data.collector";
import type { RefreshFingerprint } from "@/features/live-dashboard/types";

let lastFingerprint: RefreshFingerprint | null = null;

export function shouldRefreshDashboard(): boolean {
  const current = computeRefreshFingerprint();
  const changed = fingerprintsChanged(lastFingerprint, current);
  if (changed) {
    lastFingerprint = current;
  }
  return changed;
}

export function resetRefreshFingerprint(): void {
  lastFingerprint = null;
}

export function markFingerprintCurrent(): void {
  lastFingerprint = computeRefreshFingerprint();
}

export function getLastFingerprint(): RefreshFingerprint | null {
  return lastFingerprint;
}
