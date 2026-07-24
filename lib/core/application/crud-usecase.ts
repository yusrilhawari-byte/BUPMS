import { BaseUseCase } from "@/lib/core/application/base-usecase";
import { fail, ok, type Result } from "@/lib/core/application/result";
import type {
  BaseRepository,
  Identifiable,
  QueryRequest,
} from "@/lib/core/repository/base-repository";
import type { PaginatedResult } from "@/lib/core/application/paginated-result";
import type { Identifier } from "@/lib/core/types/common";

/** Generic create use-case backed by a repository. */
export abstract class CreateUseCase<
  TEntity extends Identifiable,
  TInput,
> extends BaseUseCase<TInput, TEntity> {
  protected constructor(protected readonly repository: BaseRepository<TEntity>) {
    super();
  }

  protected abstract mapInputToEntity(input: TInput): TEntity;

  protected async run(input: TInput): Promise<Result<TEntity>> {
    const entity = this.mapInputToEntity(input);
    const created = await this.repository.create(entity);
    return ok(created, "Created.");
  }
}

/** Generic update use-case backed by a repository. */
export abstract class UpdateUseCase<
  TEntity extends Identifiable,
  TInput extends { id: Identifier },
> extends BaseUseCase<TInput, TEntity> {
  protected constructor(protected readonly repository: BaseRepository<TEntity>) {
    super();
  }

  protected abstract mapInputToEntity(input: TInput, existing: TEntity): TEntity;

  protected async run(input: TInput): Promise<Result<TEntity>> {
    const existing = await this.repository.findById(input.id);

    if (!existing) {
      return fail(`Entity ${input.id} not found.`);
    }

    const entity = this.mapInputToEntity(input, existing);
    const updated = await this.repository.update(entity);
    return ok(updated, "Updated.");
  }
}

/** Generic delete use-case backed by a repository. */
export class DeleteUseCase<TEntity extends Identifiable> extends BaseUseCase<
  { id: Identifier },
  { id: Identifier }
> {
  constructor(protected readonly repository: BaseRepository<TEntity>) {
    super();
  }

  protected async run(request: { id: Identifier }): Promise<Result<{ id: Identifier }>> {
    const existing = await this.repository.findById(request.id);

    if (!existing) {
      return fail(`Entity ${request.id} not found.`);
    }

    await this.repository.delete(request.id);
    return ok({ id: request.id }, "Deleted.");
  }
}

/** Generic load-by-id use-case backed by a repository. */
export class LoadUseCase<TEntity extends Identifiable> extends BaseUseCase<
  { id: Identifier },
  TEntity
> {
  constructor(protected readonly repository: BaseRepository<TEntity>) {
    super();
  }

  protected async run(request: { id: Identifier }): Promise<Result<TEntity>> {
    const entity = await this.repository.findById(request.id);

    if (!entity) {
      return fail(`Entity ${request.id} not found.`);
    }

    return ok(entity, "Loaded.");
  }
}

/** Generic list/query use-case backed by a repository. */
export class ListUseCase<TEntity extends Identifiable & Record<string, unknown>> extends BaseUseCase<
  QueryRequest<TEntity>,
  PaginatedResult<TEntity>
> {
  constructor(protected readonly repository: BaseRepository<TEntity>) {
    super();
  }

  protected async run(
    request: QueryRequest<TEntity>
  ): Promise<Result<PaginatedResult<TEntity>>> {
    const result = await this.repository.query(request);
    return ok(result, `${result.totalItems} item(s) loaded.`);
  }
}

/** Generic find-one use-case backed by a repository. */
export class FindOneUseCase<TEntity extends Identifiable & Record<string, unknown>> extends BaseUseCase<
  QueryRequest<TEntity>,
  TEntity
> {
  constructor(protected readonly repository: BaseRepository<TEntity>) {
    super();
  }

  protected async run(request: QueryRequest<TEntity>): Promise<Result<TEntity>> {
    const entity = await this.repository.findOne(request);

    if (!entity) {
      return fail("Entity not found.");
    }

    return ok(entity, "Loaded.");
  }
}
