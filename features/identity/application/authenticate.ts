import type { User } from "@/features/identity/domain/user";
import type { IdentitySession } from "@/features/identity/domain/session";
import {
  authenticationService,
  type SignInInput,
} from "@/features/identity/services/authentication-service";
import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { fail, ok, type Result } from "@/lib/core/application/result";
import { createValidator } from "@/lib/core/domain/validator";

type AuthenticateInput = {
  username: string;
  password: string;
};

class AuthenticateUseCase extends BaseUseCase<AuthenticateInput, User> {
  protected validate(input: AuthenticateInput) {
    return createValidator<AuthenticateInput>()
      .required("username")
      .required("password")
      .validate(input);
  }

  protected run(input: AuthenticateInput): Result<User> {
    const user = authenticationService.authenticate(input.username, input.password);
    if (!user) {
      return fail("Invalid username or password.");
    }
    return ok(user, "Authenticated.");
  }
}

class SignInUseCase extends BaseUseCase<SignInInput, { user: User; session: IdentitySession }> {
  protected validate(input: SignInInput) {
    return createValidator<SignInInput>()
      .required("username")
      .required("password")
      .validate(input);
  }

  protected run(input: SignInInput): Result<{ user: User; session: IdentitySession }> {
    const result = authenticationService.signIn(input);
    if (!result) {
      return fail("Invalid username or password.");
    }
    return ok(result, "Signed in.");
  }
}

class SignOutUseCase extends BaseUseCase<Record<string, never>, { signedOut: boolean }> {
  protected run(): Result<{ signedOut: boolean }> {
    authenticationService.signOut();
    return ok({ signedOut: true }, "Signed out.");
  }
}

class CurrentUserUseCase extends BaseUseCase<Record<string, never>, User> {
  protected run(): Result<User> {
    const user = authenticationService.currentUser();
    if (!user) {
      return fail("No active session.");
    }
    return ok(user, "Current user loaded.");
  }
}

class RefreshSessionUseCase extends BaseUseCase<Record<string, never>, IdentitySession> {
  protected run(): Result<IdentitySession> {
    const session = authenticationService.refreshSession();
    if (!session) {
      return fail("No active session to refresh.");
    }
    return ok(session, "Session refreshed.");
  }
}

const authenticateUseCase = new AuthenticateUseCase();
const signInUseCase = new SignInUseCase();
const signOutUseCase = new SignOutUseCase();
const currentUserUseCase = new CurrentUserUseCase();
const refreshSessionUseCase = new RefreshSessionUseCase();

export async function authenticate(input: AuthenticateInput): Promise<Result<User>> {
  return authenticateUseCase.execute(input);
}

export async function signIn(input: SignInInput): Promise<Result<{ user: User; session: IdentitySession }>> {
  return signInUseCase.execute(input);
}

export async function signOut(): Promise<Result<{ signedOut: boolean }>> {
  return signOutUseCase.execute({});
}

export async function currentUser(): Promise<Result<User>> {
  return currentUserUseCase.execute({});
}

export async function refreshSession(): Promise<Result<IdentitySession>> {
  return refreshSessionUseCase.execute({});
}
