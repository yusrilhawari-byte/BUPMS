import type { User } from "@/features/identity/domain/user";
import { identityService } from "@/features/identity/services/identity-service";
import type { ChangePlantInput } from "@/features/identity/types";
import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { fail, ok, type Result } from "@/lib/core/application/result";

class ChangePlantUseCase extends BaseUseCase<ChangePlantInput, User> {
  protected run(input: ChangePlantInput): Result<User> {
    try {
      const user = identityService.changePlant(input);
      return ok(user, "Plant changed.");
    } catch (error) {
      return fail(error instanceof Error ? error.message : "Failed to change plant.");
    }
  }
}

const changePlantUseCase = new ChangePlantUseCase();

export async function changePlant(input: ChangePlantInput): Promise<Result<User>> {
  return changePlantUseCase.execute(input);
}
