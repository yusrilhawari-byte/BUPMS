import { BaseMasterService } from "@/features/master-data/services/base-master-service";
import { getMasterDataStore } from "@/features/master-data/repositories/master-data-store";
import type { CompanyRecord, ListQuery } from "@/features/master-data/types";

class CompanyService extends BaseMasterService<CompanyRecord> {
  protected readonly repository = getMasterDataStore().companies;

  protected readonly searchFields: (keyof CompanyRecord)[] = ["code", "name", "description"];

  protected readonly entityLabel = "Company";

  getDefaultCompany(): CompanyRecord | null {
    const first = this.repository.findAll()[0] as CompanyRecord | undefined;
    return first ?? null;
  }

  listActive(query: ListQuery = {}) {
    return this.list({ ...query, status: "active" });
  }
}

export const companyService = new CompanyService();
