import { BaseMasterService } from "@/features/master-data/services/base-master-service";
import { getMasterDataStore } from "@/features/master-data/repositories/master-data-store";
import type { EquipmentCategoryRecord, EquipmentTypeRecord, ListQuery } from "@/features/master-data/types";

class EquipmentTypeService extends BaseMasterService<EquipmentTypeRecord> {
  protected readonly repository = getMasterDataStore().equipmentTypes;

  protected readonly searchFields: (keyof EquipmentTypeRecord)[] = ["code", "name", "description"];

  protected readonly entityLabel = "EquipmentType";

  listCategories(): EquipmentCategoryRecord[] {
    return getMasterDataStore().equipmentCategories.findAll() as EquipmentCategoryRecord[];
  }

  listByCategory(categoryId: string, query: ListQuery = {}) {
    const items = this.repository
      .findAll()
      .filter((type) => type.categoryId === categoryId) as EquipmentTypeRecord[];
    return {
      items,
      total: items.length,
      page: 1,
      pageSize: items.length,
      totalPages: 1,
    };
  }

  listAllWithCategories() {
    const categories = this.listCategories();
    const types = this.repository.findAll() as EquipmentTypeRecord[];
    return categories.map((category) => ({
      category,
      types: types.filter((type) => type.categoryId === category.id),
    }));
  }
}

export const equipmentTypeService = new EquipmentTypeService();
