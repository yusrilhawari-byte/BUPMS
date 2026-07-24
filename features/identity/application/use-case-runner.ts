import type { Result } from "@/lib/core/application/result";
import type { BaseUseCase } from "@/lib/core/application/base-usecase";

/**
 * Executes a use case synchronously when {@link BaseUseCase.run} is synchronous.
 */
export function executeUseCaseSync<TRequest, TResponse>(
  useCase: BaseUseCase<TRequest, TResponse>,
  request: TRequest
): Promise<Result<TResponse>> {
  return useCase.execute(request);
}
