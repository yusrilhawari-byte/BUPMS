import { isDevelopment } from "@/lib/dev/is-development";

export type BenchmarkEntry = {
  label: string;
  durationMs: number;
  timestamp: number;
};

const benchmarks: BenchmarkEntry[] = [];
const MAX_ENTRIES = 40;

export function recordBenchmark(label: string, startMs: number): void {
  if (!isDevelopment()) return;
  benchmarks.unshift({
    label,
    durationMs: Math.round((performance.now() - startMs) * 100) / 100,
    timestamp: Date.now(),
  });
  if (benchmarks.length > MAX_ENTRIES) {
    benchmarks.length = MAX_ENTRIES;
  }
}

export function startBenchmark(): number {
  return performance.now();
}

export function getBenchmarkEntries(): BenchmarkEntry[] {
  return [...benchmarks];
}

export function clearBenchmarks(): void {
  benchmarks.length = 0;
}
