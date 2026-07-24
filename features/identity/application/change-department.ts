import type { User } from "@/features/identity/domain/user";
import { identityService } from "@/features/identity/services/identity-service";
import type { ChangeDepartmentInput } from "@/features/identity/types";
import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { fail, ok, type Result } from "@/lib/core/application/result";

class ChangeDepartmentUseCase extends BaseUseCase<ChangeDepartmentInput, User> {
  protected run(input: ChangeDepartmentInput): Result<User> {
    try {
      const user = identityService.changeDepartment(input);
      return ok(user, "Department changed.");
    } catch (error) {
      return fail(error instanceof Error ? error.message : "Failed to change department.");
    }
  }
}

const changeDepartmentUseCase = new ChangeDepartmentUseCase();

export async function changeDepartment(input: ChangeDepartmentInput): Promise<Result<User>> {
  return changeDepartmentUseCase.execute(input);
}
