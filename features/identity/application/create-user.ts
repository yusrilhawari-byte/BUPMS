import type { User } from "@/features/identity/domain/user";
import { identityService } from "@/features/identity/services/identity-service";
import type { CreateUserInput } from "@/features/identity/types";
import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { fail, ok, type Result } from "@/lib/core/application/result";
import { createValidator } from "@/lib/core/domain/validator";

class CreateUserUseCase extends BaseUseCase<CreateUserInput, User> {
  protected validate(input: CreateUserInput) {
    return createValidator<Record<string, unknown>>()
      .required("employeeId")
      .required("username")
      .required("fullName")
      .required("email")
      .email("email")
      .validate(input as Record<string, unknown>);
  }

  protected run(input: CreateUserInput): Result<User> {
    try {
      const user = identityService.createUser(input);
      return ok(user, `User "${user.fullName}" created.`);
    } catch (error) {
      return fail(error instanceof Error ? error.message : "Failed to create user.");
    }
  }
}

const createUserUseCase = new CreateUserUseCase();

export async function createUser(input: CreateUserInput): Promise<Result<User>> {
  return createUserUseCase.execute(input);
}
