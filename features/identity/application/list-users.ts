import type { User } from "@/features/identity/domain/user";
import { identityService } from "@/features/identity/services/identity-service";
import type { UserListFilter, UserListResult, UserListSort } from "@/features/identity/types";
import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { ok, type Result } from "@/lib/core/application/result";

type ListUsersRequest = {
  filter?: UserListFilter;
  sort?: UserListSort;
};

class ListUsersUseCase extends BaseUseCase<ListUsersRequest, UserListResult> {
  protected run(request: ListUsersRequest): Result<UserListResult> {
    const users = identityService.listUsers(request.filter, request.sort ?? "updated-desc");
    return ok(
      {
        users,
        total: users.length,
      },
      `${users.length} user(s) loaded.`
    );
  }
}

const listUsersUseCase = new ListUsersUseCase();

export async function listUsers(
  filter?: UserListFilter,
  sort: UserListSort = "updated-desc"
): Promise<Result<UserListResult>> {
  return listUsersUseCase.execute({ filter, sort });
}
