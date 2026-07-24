import { validateUtility } from "@/features/master-data/validators";
import { BaseMasterService } from "@/features/master-data/services/base-master-service";
import { getMasterDataStore } from "@/features/master-data/repositories/master-data-store";
import type { ListQuery, UtilityRecord } from "@/features/master-data/types";
import { areaService } from "@/features/master-data/services/area-service";
import { plantService } from "@/features/master-data/services/plant-service";

class UtilityService extends BaseMasterService<UtilityRecord> {
  protected readonly repository = getMasterDataStore().utilities;

  protected readonly searchFields: (keyof UtilityRecord)[] = [
    "code",
    "name",
    "description",
    "utilityType",
  ];

  protected readonly entityLabel = "Utility";

  create(
    input: Omit<UtilityRecord, "id" | "createdAt" | "updatedAt" | "status" | "archivedAt">
  ) {
    const validation = validateUtility(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }
    if (!plantService.findById(input.plantId)) throw new Error("Plant not found.");
    if (!areaService.findById(input.areaId)) throw new Error("Area not found.");
    return super.create(input);
  }

  listByPlant(plantId: string, query: ListQuery = {}) {
    const items = this.repository
      .findAll()
      .filter((utility) => utility.plantId === plantId) as UtilityRecord[];
    return {
      items,
      total: items.length,
      page: 1,
      pageSize: items.length,
      totalPages: 1,
    };
  }
}

export const utilityService = new UtilityService();
