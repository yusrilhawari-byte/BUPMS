import type { ListQuery, MasterDataStatus, PaginatedList } from "@/features/master-data/types";
import { getMasterDataStore } from "@/features/master-data/repositories/master-data-store";
import { applyListQuery, isDuplicateCode, nowIso } from "@/features/master-data/utils/query";
import { generateId } from "@/lib/core/utils/id";
import type { Identifiable } from "@/lib/core/repository/base-repository";
import type { MemoryRepository } from "@/lib/core/repository/memory-repository";

type MasterEntity = Identifiable & {
  code: string;
  name: string;
  description: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string | null;
};

export abstract class BaseMasterService<T extends MasterEntity> {
  protected abstract readonly repository: MemoryRepository<T>;

  protected abstract readonly searchFields: (keyof T)[];

  protected abstract readonly entityLabel: string;

  list(query: ListQuery = {}): PaginatedList<T> {
    return applyListQuery(this.repository, query, this.searchFields);
  }

  findById(id: string): T | null {
    return (this.repository.findById(id) as T | null) ?? null;
  }

  search(term: string, query: ListQuery = {}): PaginatedList<T> {
    return this.list({ ...query, search: term });
  }

  create(input: Omit<T, "id" | "createdAt" | "updatedAt" | "status" | "archivedAt">): T {
    if (isDuplicateCode(this.repository.findAll(), input.code)) {
      throw new Error(`${this.entityLabel} code "${input.code}" already exists.`);
    }

    const now = nowIso();
    const entity = {
      ...input,
      id: generateId(this.entityLabel.toLowerCase()),
      status: "active" as MasterDataStatus,
      archivedAt: null,
      createdAt: now,
      updatedAt: now,
    } as T;

    this.repository.create(entity);
    getMasterDataStore().persist();
    return entity;
  }

  update(id: string, input: Partial<T>): T {
    const existing = this.findById(id);
    if (!existing) throw new Error(`${this.entityLabel} not found.`);

    if (input.code && isDuplicateCode(this.repository.findAll(), input.code, id)) {
      throw new Error(`${this.entityLabel} code "${input.code}" already exists.`);
    }

    const updated = {
      ...existing,
      ...input,
      id: existing.id,
      updatedAt: nowIso(),
    } as T;

    this.repository.update(updated);
    getMasterDataStore().persist();
    return updated;
  }

  delete(id: string): T {
    return this.update(id, { status: "deactivated" } as Partial<T>);
  }

  archive(id: string): T {
    const updated = this.update(id, {
      status: "archived",
      archivedAt: nowIso(),
    } as Partial<T>);
    return updated;
  }

  restore(id: string): T {
    return this.update(id, {
      status: "active",
      archivedAt: null,
    } as Partial<T>);
  }
}
