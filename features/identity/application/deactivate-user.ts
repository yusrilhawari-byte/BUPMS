import type { User } from "@/features/identity/domain/user";
import { identityService } from "@/features/identity/services/identity-service";
import type { DeactivateUserInput } from "@/features/identity/types";
import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { fail, ok, type Result } from "@/lib/core/application/result";

class DeactivateUserUseCase extends BaseUseCase<DeactivateUserInput, User> {
  protected run(input: DeactivateUserInput): Result<User> {
    try {
      const user = identityService.deactivateUser(input.userId);
      return ok(user, `User "${user.fullName}" deactivated.`);
    } catch (error) {
      return fail(error instanceof Error ? error.message : "Failed to deactivate user.");
    }
  }
}

const deactivateUserUseCase = new DeactivateUserUseCase();

export async function deactivateUser(input: DeactivateUserInput): Promise<Result<User>> {
  return deactivateUserUseCase.execute(input);
}
