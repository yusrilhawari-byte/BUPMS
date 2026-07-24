import { validateArea } from "@/features/master-data/validators";
import { BaseMasterService } from "@/features/master-data/services/base-master-service";
import { getMasterDataStore } from "@/features/master-data/repositories/master-data-store";
import type { AreaRecord, ListQuery } from "@/features/master-data/types";
import { plantService } from "@/features/master-data/services/plant-service";

class AreaService extends BaseMasterService<AreaRecord> {
  protected readonly repository = getMasterDataStore().areas;

  protected readonly searchFields: (keyof AreaRecord)[] = ["code", "name", "description"];

  protected readonly entityLabel = "Area";

  create(input: Omit<AreaRecord, "id" | "createdAt" | "updatedAt" | "status" | "archivedAt">) {
    const validation = validateArea(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }
    if (!plantService.findById(input.plantId)) {
      throw new Error("Plant not found.");
    }
    return super.create(input);
  }

  listByPlant(plantId: string, query: ListQuery = {}) {
    const items = this.repository
      .findAll()
      .filter((area) => area.plantId === plantId) as AreaRecord[];
    return {
      items,
      total: items.length,
      page: 1,
      pageSize: items.length,
      totalPages: 1,
    };
  }
}

export const areaService = new AreaService();
