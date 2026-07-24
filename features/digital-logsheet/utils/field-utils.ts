import type { LogsheetFieldValue } from "@/features/digital-logsheet/types";

export function formatFieldValue(
  value: LogsheetFieldValue,
  unit?: string
): string {
  if (value === null || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return unit ? `${value} ${unit}` : String(value);
}

export function formatTimestamp(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function toInputString(value: LogsheetFieldValue): string {
  if (value === null || value === false) return "";
  if (typeof value === "boolean") return value ? "true" : "";
  return String(value);
}

export function parseNumberInput(value: string): number | "" {
  if (value.trim() === "") return "";
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : "";
}
