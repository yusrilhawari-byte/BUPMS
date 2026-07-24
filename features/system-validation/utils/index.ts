export function nowIso(): string {
  return new Date().toISOString();
}

export function elapsedMs(start: number): number {
  return Math.max(0, Date.now() - start);
}

export function scoreFromChecks(passed: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((passed / total) * 100);
}

export function resolveModuleStatus(
  score: number,
  errors: string[]
): "pass" | "warn" | "fail" {
  if (errors.length > 0 || score < 50) return "fail";
  if (score < 100) return "warn";
  return "pass";
}
