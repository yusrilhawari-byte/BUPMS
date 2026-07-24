export function nowIso(): string {
  return new Date().toISOString();
}

export function durationMs(start: string, end: string): number {
  return new Date(end).getTime() - new Date(start).getTime();
}
