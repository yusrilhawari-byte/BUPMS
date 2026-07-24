import { fail, ok, type Result } from "@/lib/core/application/result";
import {
  validationToDomainError,
  type ValidationResult,
} from "@/lib/core/domain/validator";

/**
 * Base application use-case with validation and lifecycle hooks.
 * Contains no business rules — engines provide concrete implementations.
 */
export abstract class BaseUseCase<TRequest, TResponse> {
  async execute(request: TRequest): Promise<Result<TResponse>> {
    const authorizationError = this.authorize(request);
    if (authorizationError) {
      return fail(authorizationError);
    }

    const validation = this.validate(request);
    if (!validation.valid) {
      return fail(validationToDomainError(validation));
    }

    await this.beforeExecute(request);

    const result = await this.run(request);

    await this.afterExecute(request, result);

    return result;
  }

  /** Core use-case execution implemented by engine-specific subclasses. */
  protected abstract run(
    request: TRequest
  ): Result<TResponse> | Promise<Result<TResponse>>;

  /** Optional request validation hook. */
  protected validate(_request: TRequest): ValidationResult {
    return { valid: true, errors: [] };
  }

  /** Optional authorization hook. Return message when unauthorized. */
  protected authorize(_request: TRequest): string | null {
    return null;
  }

  /** Hook executed before {@link run}. */
  protected beforeExecute(_request: TRequest): void | Promise<void> {}

  /** Hook executed after {@link run}. */
  protected afterExecute(
    _request: TRequest,
    _result: Result<TResponse>
  ): void | Promise<void> {}
}
