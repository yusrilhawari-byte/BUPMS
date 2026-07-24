import type {
  EngineeringVariableRecord,
  PaginatedVariableList,
  VariableListQuery,
} from "@/features/engineering-variable-registry/types";
import { DEFAULT_PAGE_SIZE } from "@/features/engineering-variable-registry/constants";
import type { MemoryRepository } from "@/lib/core/repository/memory-repository";

export function nowIso(): string {
  return new Date().toISOString();
}

export function isDuplicateCode(
  items: EngineeringVariableRecord[],
  code: string,
  excludeId?: string
): boolean {
  const normalized = code.trim().toUpperCase();
  return items.some(
    (item) => item.code.toUpperCase() === normalized && item.id !== excludeId
  );
}

export function isDuplicateNamePerEquipment(
  items: EngineeringVariableRecord[],
  name: string,
  equipmentId: string,
  excludeId?: string
): boolean {
  const normalized = name.trim().toLowerCase();
  return items.some(
    (item) =>
      item.equipmentId === equipmentId &&
      item.name.toLowerCase() === normalized &&
      item.id !== excludeId
  );
}

export function applyVariableListQuery(
  repository: MemoryRepository<EngineeringVariableRecord>,
  listQuery: VariableListQuery
): PaginatedVariableList {
  let items = repository.findAll() as EngineeringVariableRecord[];

  if (listQuery.status && listQuery.status !== "all") {
    items = items.filter((item) => item.status === listQuery.status);
  }
  if (listQuery.plantId) {
    items = items.filter((item) => item.plantId === listQuery.plantId);
  }
  if (listQuery.equipmentId) {
    items = items.filter((item) => item.equipmentId === listQuery.equipmentId);
  }
  if (listQuery.category && listQuery.category !== "all") {
    items = items.filter((item) => item.category === listQuery.category);
  }
  if (listQuery.dataType && listQuery.dataType !== "all") {
    items = items.filter((item) => item.dataType === listQuery.dataType);
  }
  if (listQuery.source && listQuery.source !== "all") {
    items = items.filter((item) => item.source === listQuery.source);
  }
  if (listQuery.dependencyDomain && listQuery.dependencyId) {
    const domain = listQuery.dependencyDomain;
    const depId = listQuery.dependencyId;
    items = items.filter((item) => item.dependencies[domain]?.includes(depId));
  }
  if (listQuery.search) {
    const term = listQuery.search.toLowerCase();
    items = items.filter(
      (item) =>
        item.code.toLowerCase().includes(term) ||
        item.name.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term)
    );
  }

  const sortBy = listQuery.sortBy ?? "code";
  const direction = listQuery.sortDirection ?? "asc";
  items.sort((a, b) => {
    const av = String(a[sortBy as keyof EngineeringVariableRecord] ?? "");
    const bv = String(b[sortBy as keyof EngineeringVariableRecord] ?? "");
    return direction === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
  });

  const page = listQuery.page ?? 1;
  const pageSize = listQuery.pageSize ?? DEFAULT_PAGE_SIZE;
  const start = (page - 1) * pageSize;
  const paged = items.slice(start, start + pageSize);

  return {
    items: paged,
    total: items.length,
    page,
    pageSize,
    totalPages: Math.ceil(items.length / pageSize) || 1,
  };
}

export function emptyDependencies() {
  return {
    calculation: [],
    performance: [],
    rule: [],
    finding: [],
    recommendation: [],
    prediction: [],
    decision: [],
    dashboard: [],
    digitalTwin: [],
    report: [],
  };
}

export function emptyLimits() {
  return {
    target: null,
    minimum: null,
    maximum: null,
    warningLow: null,
    warningHigh: null,
    alarmLow: null,
    alarmHigh: null,
  };
}
