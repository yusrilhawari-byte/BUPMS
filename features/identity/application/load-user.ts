import type { User } from "@/features/identity/domain/user";
import { identityService } from "@/features/identity/services/identity-service";
import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { fail, ok, type Result } from "@/lib/core/application/result";

class LoadUserUseCase extends BaseUseCase<{ id: string }, User> {
  protected run(request: { id: string }): Result<User> {
    const user = identityService.getById(request.id);
    if (!user) {
      return fail(`User ${request.id} not found.`);
    }
    return ok(user, "User loaded.");
  }
}

const loadUserUseCase = new LoadUserUseCase();

export async function loadUser(userId: string): Promise<Result<User>> {
  return loadUserUseCase.execute({ id: userId });
}
