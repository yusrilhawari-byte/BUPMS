import type { User } from "@/features/identity/domain/user";
import { identityService } from "@/features/identity/services/identity-service";
import type { UpdateUserInput } from "@/features/identity/types";
import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { fail, ok, type Result } from "@/lib/core/application/result";

class UpdateUserUseCase extends BaseUseCase<UpdateUserInput, User> {
  protected run(input: UpdateUserInput): Result<User> {
    try {
      const user = identityService.updateUser(input);
      return ok(user, `User "${user.fullName}" updated.`);
    } catch (error) {
      return fail(error instanceof Error ? error.message : "Failed to update user.");
    }
  }
}

const updateUserUseCase = new UpdateUserUseCase();

export async function updateUser(input: UpdateUserInput): Promise<Result<User>> {
  return updateUserUseCase.execute(input);
}
