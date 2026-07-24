import type { User } from "@/features/identity/domain/user";
import { identityService } from "@/features/identity/services/identity-service";
import type { AssignRoleInput } from "@/features/identity/types";
import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { fail, ok, type Result } from "@/lib/core/application/result";

class AssignRoleUseCase extends BaseUseCase<AssignRoleInput, User> {
  protected run(input: AssignRoleInput): Result<User> {
    try {
      const user = identityService.assignRole(input);
      return ok(user, "Role assigned.");
    } catch (error) {
      return fail(error instanceof Error ? error.message : "Failed to assign role.");
    }
  }
}

const assignRoleUseCase = new AssignRoleUseCase();

export async function assignRole(input: AssignRoleInput): Promise<Result<User>> {
  return assignRoleUseCase.execute(input);
}
