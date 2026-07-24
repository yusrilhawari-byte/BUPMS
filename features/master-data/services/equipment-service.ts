import {
  buildEquipmentDetailView,
  globalSearch,
} from "@/features/master-data/builders/master-data-builder";
import { validateEquipment } from "@/features/master-data/validators";
import { BaseMasterService } from "@/features/master-data/services/base-master-service";
import { getMasterDataStore } from "@/features/master-data/repositories/master-data-store";
import { companyService } from "@/features/master-data/services/company-service";
import { areaService } from "@/features/master-data/services/area-service";
import { plantService } from "@/features/master-data/services/plant-service";
import { utilityService } from "@/features/master-data/services/utility-service";
import type {
  EquipmentDetailView,
  EquipmentRecord,
  ListQuery,
  SearchResultItem,
} from "@/features/master-data/types";
import { isDuplicateTag } from "@/features/master-data/utils/query";
import { generateId } from "@/lib/core/utils/id";
import { nowIso } from "@/features/master-data/utils/query";

class EquipmentService extends BaseMasterService<EquipmentRecord> {
  protected readonly repository = getMasterDataStore().equipment;

  protected readonly searchFields: (keyof EquipmentRecord)[] = [
    "tagNumber",
    "name",
    "description",
    "manufacturer",
    "model",
    "serialNumber",
    "location",
  ];

  protected readonly entityLabel = "Equipment";

  create(
    input: Omit<
      EquipmentRecord,
      "id" | "companyId" | "code" | "createdAt" | "updatedAt" | "status" | "archivedAt"
    >
  ) {
    const validation = validateEquipment(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    this.assertRelationships(input);
    this.assertUniqueTag(input.tagNumber);

    const company = companyService.getDefaultCompany();
    if (!company) throw new Error("Company not configured.");

    const record = super.create({
      ...input,
      companyId: company.id,
      code: input.tagNumber,
    });

    getMasterDataStore().equipmentTags.create({
      id: generateId("eq-tag"),
      equipmentId: record.id,
      tagNumber: record.tagNumber,
      description: `Primary tag for ${record.name}`,
      status: "active",
      archivedAt: null,
      createdAt: nowIso(),
      updatedAt: nowIso(),
    });
    getMasterDataStore().persist();

    return record;
  }

  update(id: string, input: Partial<EquipmentRecord>): EquipmentRecord {
    if (input.tagNumber) {
      this.assertUniqueTag(input.tagNumber, id);
    }
    if (input.plantId || input.areaId || input.utilityId) {
      const existing = this.findById(id);
      if (!existing) throw new Error("Equipment not found.");
      this.assertRelationships({ ...existing, ...input });
    }
    return super.update(id, input);
  }

  findDetailById(id: string): EquipmentDetailView | null {
    const record = this.findById(id);
    return record ? buildEquipmentDetailView(record) : null;
  }

  listByHierarchy(query: ListQuery = {}) {
    let items = this.repository.findAll() as EquipmentRecord[];

    if (query.plantId) items = items.filter((item) => item.plantId === query.plantId);
    if (query.areaId) items = items.filter((item) => item.areaId === query.areaId);
    if (query.utilityId) items = items.filter((item) => item.utilityId === query.utilityId);
    if (query.status && query.status !== "all") {
      items = items.filter((item) => item.status === query.status);
    }
    if (query.search) {
      const term = query.search.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.tagNumber.toLowerCase().includes(term) ||
          item.manufacturer.toLowerCase().includes(term)
      );
    }

    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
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

  globalSearch(term: string): SearchResultItem[] {
    return globalSearch(term);
  }

  private assertRelationships(
    input: Pick<EquipmentRecord, "plantId" | "areaId" | "utilityId" | "systemId" | "typeId">
  ) {
    if (!plantService.findById(input.plantId)) throw new Error("Plant not found.");
    if (!areaService.findById(input.areaId)) throw new Error("Area not found.");
    if (!utilityService.findById(input.utilityId)) throw new Error("Utility not found.");
    const system = getMasterDataStore().systems.findById(input.systemId);
    if (!system) throw new Error("System not found.");
    const type = getMasterDataStore().equipmentTypes.findById(input.typeId);
    if (!type) throw new Error("Equipment type not found.");
  }

  private assertUniqueTag(tagNumber: string, excludeId?: string) {
    const all = this.repository.findAll() as EquipmentRecord[];
    if (isDuplicateTag([], tagNumber, excludeId, all)) {
      throw new Error(`Tag number "${tagNumber}" already exists.`);
    }
  }
}

export const equipmentService = new EquipmentService();
