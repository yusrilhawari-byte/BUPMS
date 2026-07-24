import type { Dictionary } from "@/lib/core/types/common";

/**
 * Domain-level error with a stable code and optional structured details.
 */
export class DomainError extends Error {
  readonly code: string;

  readonly details?: Dictionary<unknown>;

  constructor(code: string, message: string, details?: Dictionary<unknown>) {
    super(message);
    this.name = "DomainError";
    this.code = code;
    this.details = details;
  }
}
