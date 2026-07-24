import { DomainError } from "@/lib/core/domain/domain-error";
import type { Timestamp } from "@/lib/core/types/common";

/** Successful application result. */
export type SuccessResult<T> = {
  success: true;
  message: string;
  data: T;
  timestamp: Timestamp;
};

/** Failed application result. */
export type FailureResult = {
  success: false;
  message: string;
  error: DomainError | string;
  timestamp: Timestamp;
};

/** Generic application result wrapper. */
export type Result<T> = SuccessResult<T> | FailureResult;

function currentTimestamp(): Timestamp {
  return new Date().toISOString();
}

/**
 * Creates a successful {@link Result}.
 */
export function ok<T>(data: T, message = "Success"): SuccessResult<T> {
  return {
    success: true,
    message,
    data,
    timestamp: currentTimestamp(),
  };
}

/**
 * Creates a failed {@link Result}.
 */
export function fail(error: DomainError | string, message?: string): FailureResult {
  const resolvedMessage =
    message ?? (error instanceof DomainError ? error.message : error);

  return {
    success: false,
    message: resolvedMessage,
    error,
    timestamp: currentTimestamp(),
  };
}

/**
 * Type guard for successful results.
 */
export function isOk<T>(result: Result<T>): result is SuccessResult<T> {
  return result.success;
}

/**
 * Type guard for failed results.
 */
export function isFail<T>(result: Result<T>): result is FailureResult {
  return !result.success;
}
