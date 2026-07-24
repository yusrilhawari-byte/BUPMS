import { DEFAULT_ID_PREFIX } from "@/lib/core/constants/defaults";

/**
 * Generates a unique identifier with an optional prefix.
 * Uses timestamp and random suffix for collision resistance.
 */
export function generateId(prefix: string = DEFAULT_ID_PREFIX): string {
  const random = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now()}-${random}`;
}
