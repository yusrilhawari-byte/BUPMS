import { DEFAULT_DATE_FORMAT } from "@/lib/core/constants/defaults";
import type { Timestamp } from "@/lib/core/types/common";

type DateInput = Date | Timestamp | number;

function toDate(value: DateInput): Date {
  if (value instanceof Date) {
    return value;
  }

  if (typeof value === "number") {
    return new Date(value);
  }

  return new Date(value);
}

function pad(value: number, length = 2): string {
  return String(value).padStart(length, "0");
}

/**
 * Formats a date value using a simple token-based pattern.
 * Supported tokens: yyyy, MM, dd, HH, mm, ss.
 */
export function formatDate(
  value: DateInput,
  pattern: string = DEFAULT_DATE_FORMAT
): string {
  const date = toDate(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  const tokens: Record<string, string> = {
    yyyy: String(date.getFullYear()),
    MM: pad(date.getMonth() + 1),
    dd: pad(date.getDate()),
    HH: pad(date.getHours()),
    mm: pad(date.getMinutes()),
    ss: pad(date.getSeconds()),
  };

  return pattern.replace(/yyyy|MM|dd|HH|mm|ss/g, (token) => tokens[token] ?? token);
}

/**
 * Parses a date input into a {@link Date} instance.
 * Returns `null` when parsing fails.
 */
export function parseDate(value: DateInput): Date | null {
  const date = toDate(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Parses a date input into an ISO-8601 timestamp string.
 * Returns `null` when parsing fails.
 */
export function parseDateToTimestamp(value: DateInput): Timestamp | null {
  const date = parseDate(value);
  return date ? date.toISOString() : null;
}
