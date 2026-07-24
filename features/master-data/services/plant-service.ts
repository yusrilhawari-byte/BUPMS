import { validatePlant } from "@/features/master-data/validators";
import { BaseMasterService } from "@/features/master-data/services/base-master-service";
import { getMasterDataStore } from "@/features/master-data/repositories/master-data-store";
import type { ListQuery, PlantRecord } from "@/features/master-data/types";
import { companyService } from "@/features/master-data/services/company-service";

class PlantService extends BaseMasterService<PlantRecord> {
  protected readonly repository = getMasterDataStore().plants;

  protected readonly searchFields: (keyof PlantRecord)[] = [
    "code",
    "name",
    "description",
    "location",
  ];

  protected readonly entityLabel = "Plant";

  create(input: Omit<PlantRecord, "id" | "createdAt" | "updatedAt" | "status" | "archivedAt">) {
    const validation = validatePlant(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }
    if (!companyService.findById(input.companyId)) {
      throw new Error("Company not found.");
    }
    return super.create(input);
  }

  listByCompany(companyId: string, query: ListQuery = {}) {
    const all = this.repository
      .findAll()
      .filter((plant) => plant.companyId === companyId) as PlantRecord[];
    if (query.search) {
      const term = query.search.toLowerCase();
      return {
        items: all.filter(
          (plant) =>
            plant.name.toLowerCase().includes(term) ||
            plant.code.toLowerCase().includes(term)
        ),
        total: all.length,
        page: 1,
        pageSize: all.length,
        totalPages: 1,
      };
    }
    return { items: all, total: all.length, page: 1, pageSize: all.length, totalPages: 1 };
  }
}

export const plantService = new PlantService();
