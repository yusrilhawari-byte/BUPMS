import { REFRESH_POLL_INTERVAL_MS } from "@/features/live-dashboard/constants";
import { shouldRefreshDashboard } from "@/features/live-dashboard/refresh/refresh-detector";

export type RefreshCallback = (reason: string) => void;

let pollTimer: ReturnType<typeof setInterval> | null = null;
let subscribers: RefreshCallback[] = [];

export function subscribeRefresh(callback: RefreshCallback): () => void {
  subscribers.push(callback);
  return () => {
    subscribers = subscribers.filter((cb) => cb !== callback);
  };
}

function notify(reason: string): void {
  for (const cb of subscribers) {
    cb(reason);
  }
}

export function startRefreshPolling(intervalMs = REFRESH_POLL_INTERVAL_MS): void {
  if (pollTimer) return;

  pollTimer = setInterval(() => {
    if (shouldRefreshDashboard()) {
      notify("data-changed");
    }
  }, intervalMs);
}

export function stopRefreshPolling(): void {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
}

export function triggerManualRefresh(): void {
  notify("manual");
}

export function getPollInterval(): number {
  return REFRESH_POLL_INTERVAL_MS;
}
