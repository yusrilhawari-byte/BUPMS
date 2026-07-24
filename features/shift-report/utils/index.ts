export function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export function parseNumeric(value: string | null | undefined): number | null {
  if (!value) return null;
  const match = value.match(/-?\d+(\.\d+)?/);
  return match ? Number(match[0]) : null;
}

export function formatAverage(values: number[], unit = ""): string | null {
  if (values.length === 0) return null;
  const avg = average(values);
  return unit ? `${avg.toFixed(1)} ${unit}` : avg.toFixed(1);
}

export function shiftDateFromIso(iso: string): string {
  return iso.slice(0, 10);
}

export function durationMs(start: string, end: string): number {
  return Math.max(0, new Date(end).getTime() - new Date(start).getTime());
}

export function uniqueBy<T>(items: T[], keyFn: (item: T) => string): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
