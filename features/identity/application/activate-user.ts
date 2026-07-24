import type { User } from "@/features/identity/domain/user";
import { identityService } from "@/features/identity/services/identity-service";
import type { ActivateUserInput } from "@/features/identity/types";
import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { fail, ok, type Result } from "@/lib/core/application/result";

class ActivateUserUseCase extends BaseUseCase<ActivateUserInput, User> {
  protected run(input: ActivateUserInput): Result<User> {
    try {
      const user = identityService.activateUser(input);
      return ok(user, `User "${user.fullName}" activated.`);
    } catch (error) {
      return fail(error instanceof Error ? error.message : "Failed to activate user.");
    }
  }
}

const activateUserUseCase = new ActivateUserUseCase();

export async function activateUser(input: ActivateUserInput): Promise<Result<User>> {
  return activateUserUseCase.execute(input);
}
