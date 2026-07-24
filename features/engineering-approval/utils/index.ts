export function nowIso(): string {
  return new Date().toISOString();
}

export function durationMs(start: string | null, end: string | null): number {
  if (!start || !end) return 0;
  return Math.max(0, new Date(end).getTime() - new Date(start).getTime());
}

export function generateSessionId(): string {
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function generateDigitalApprovalId(): string {
  return `DA-${Date.now().toString(36).toUpperCase()}`;
}
