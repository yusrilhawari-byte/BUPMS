import type { User } from "@/features/identity/domain/user";
import { identityService } from "@/features/identity/services/identity-service";
import type { RemoveRoleInput } from "@/features/identity/types";
import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { fail, ok, type Result } from "@/lib/core/application/result";

class RemoveRoleUseCase extends BaseUseCase<RemoveRoleInput, User> {
  protected run(input: RemoveRoleInput): Result<User> {
    try {
      const user = identityService.removeRole(input);
      return ok(user, "Role removed.");
    } catch (error) {
      return fail(error instanceof Error ? error.message : "Failed to remove role.");
    }
  }
}

const removeRoleUseCase = new RemoveRoleUseCase();

export async function removeRole(input: RemoveRoleInput): Promise<Result<User>> {
  return removeRoleUseCase.execute(input);
}
