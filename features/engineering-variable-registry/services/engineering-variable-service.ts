import {
  buildDependencyMatrix,
  buildVariableDetailView,
  globalVariableSearch,
} from "@/features/engineering-variable-registry/builders";
import { getVariableRegistryStore } from "@/features/engineering-variable-registry/repositories";
import type {
  EngineeringVariableRecord,
  PaginatedVariableList,
  VariableDependencyDomains,
  VariableListQuery,
} from "@/features/engineering-variable-registry/types";
import { validateEngineeringVariable } from "@/features/engineering-variable-registry/validators";
import {
  applyVariableListQuery,
  isDuplicateCode,
  isDuplicateNamePerEquipment,
  nowIso,
} from "@/features/engineering-variable-registry/utils/query";
import { generateId } from "@/lib/core/utils/id";

type CreateVariableInput = Omit<
  EngineeringVariableRecord,
  "id" | "createdAt" | "updatedAt" | "status" | "archivedAt" | "active"
> & { active?: boolean };

class EngineeringVariableService {
  private get repository() {
    return getVariableRegistryStore().variables;
  }

  list(query: VariableListQuery = {}): PaginatedVariableList {
    return applyVariableListQuery(this.repository, query);
  }

  search(term: string, query: VariableListQuery = {}): PaginatedVariableList {
    return this.list({ ...query, search: term });
  }

  findById(id: string): EngineeringVariableRecord | null {
    return (this.repository.findById(id) as EngineeringVariableRecord | null) ?? null;
  }

  findDetailById(id: string) {
    const record = this.findById(id);
    return record ? buildVariableDetailView(record) : null;
  }

  findByCode(code: string): EngineeringVariableRecord | null {
    const normalized = code.trim().toUpperCase();
    return (
      (this.repository.findAll() as EngineeringVariableRecord[]).find(
        (item) => item.code.toUpperCase() === normalized
      ) ?? null
    );
  }

  findByEquipment(equipmentId: string, query: VariableListQuery = {}): PaginatedVariableList {
    return this.list({ ...query, equipmentId });
  }

  findByCategory(category: EngineeringVariableRecord["category"], query: VariableListQuery = {}) {
    return this.list({ ...query, category });
  }

  findDependencies(
    domain: keyof VariableDependencyDomains,
    dependencyId: string
  ): EngineeringVariableRecord[] {
    return (this.repository.findAll() as EngineeringVariableRecord[]).filter((item) =>
      item.dependencies[domain]?.includes(dependencyId)
    );
  }

  create(input: CreateVariableInput): EngineeringVariableRecord {
    const validation = validateEngineeringVariable(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const all = this.repository.findAll() as EngineeringVariableRecord[];
    if (isDuplicateCode(all, input.code)) {
      throw new Error(`Variable code "${input.code}" already exists.`);
    }
    if (isDuplicateNamePerEquipment(all, input.name, input.equipmentId)) {
      throw new Error(`Variable name "${input.name}" already exists for this equipment.`);
    }

    const now = nowIso();
    const record: EngineeringVariableRecord = {
      ...(validation.data as Omit<EngineeringVariableRecord, "id" | "status" | "archivedAt" | "createdAt" | "updatedAt" | "active">),
      id: generateId("evr"),
      formula: input.formula ?? null,
      active: input.active ?? true,
      status: "active",
      archivedAt: null,
      createdAt: now,
      updatedAt: now,
    };

    this.repository.create(record);
    getVariableRegistryStore().persist();
    return record;
  }

  update(id: string, input: Partial<CreateVariableInput & { status?: EngineeringVariableRecord["status"] }>): EngineeringVariableRecord {
    const existing = this.findById(id);
    if (!existing) throw new Error("Variable not found.");

    const { status, active, ...rest } = input;
    const merged = { ...existing, ...rest };
    const validation = validateEngineeringVariable(merged);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const all = this.repository.findAll() as EngineeringVariableRecord[];
    if (input.code && isDuplicateCode(all, input.code, id)) {
      throw new Error(`Variable code "${input.code}" already exists.`);
    }
    if (
      input.name &&
      isDuplicateNamePerEquipment(all, input.name, merged.equipmentId, id)
    ) {
      throw new Error(`Variable name "${input.name}" already exists for this equipment.`);
    }

    const updated: EngineeringVariableRecord = {
      ...existing,
      ...(validation.data as Omit<EngineeringVariableRecord, "id" | "status" | "active" | "createdAt" | "updatedAt" | "archivedAt">),
      id: existing.id,
      status: status ?? existing.status,
      active: active ?? existing.active,
      createdAt: existing.createdAt,
      archivedAt: existing.archivedAt,
      updatedAt: nowIso(),
    };

    this.repository.update(updated);
    getVariableRegistryStore().persist();
    return updated;
  }

  delete(id: string): EngineeringVariableRecord {
    const existing = this.findById(id);
    if (!existing) throw new Error("Variable not found.");
    const updated = {
      ...existing,
      status: "deactivated" as const,
      active: false,
      updatedAt: nowIso(),
    };
    this.repository.update(updated);
    getVariableRegistryStore().persist();
    return updated;
  }

  archive(id: string): EngineeringVariableRecord {
    const existing = this.findById(id);
    if (!existing) throw new Error("Variable not found.");
    const updated = { ...existing, status: "archived" as const, archivedAt: nowIso(), active: false };
    this.repository.update(updated);
    getVariableRegistryStore().persist();
    return updated;
  }

  restore(id: string): EngineeringVariableRecord {
    const existing = this.findById(id);
    if (!existing) throw new Error("Variable not found.");
    const updated = {
      ...existing,
      status: "active" as const,
      archivedAt: null,
      active: true,
      updatedAt: nowIso(),
    };
    this.repository.update(updated);
    getVariableRegistryStore().persist();
    return updated;
  }

  clone(id: string, overrides?: Partial<CreateVariableInput>): EngineeringVariableRecord {
    const source = this.findById(id);
    if (!source) throw new Error("Variable not found.");

    const { id: _id, createdAt: _c, updatedAt: _u, archivedAt: _a, ...rest } = source;
    const cloneCode = overrides?.code ?? `${source.code}_COPY`;
    const cloneName = overrides?.name ?? `${source.name} (Copy)`;

    return this.create({
      ...rest,
      ...overrides,
      code: cloneCode,
      name: cloneName,
    });
  }

  getDependencyMatrix() {
    return buildDependencyMatrix();
  }

  globalSearch(term: string) {
    return globalVariableSearch(term);
  }
}

export const engineeringVariableService = new EngineeringVariableService();
