import { MASTER_DATA_STORAGE_KEY } from "@/features/master-data/constants";
import { seedMasterDataStore } from "@/features/master-data/repositories/master-data-seed";
import type {
  AreaRecord,
  BuildingRecord,
  CompanyRecord,
  DepartmentRecord,
  EquipmentCategoryRecord,
  EquipmentRecord,
  EquipmentTagRecord,
  EquipmentTypeRecord,
  MasterDataStoreSnapshot,
  PlantRecord,
  SystemRecord,
  UtilityRecord,
} from "@/features/master-data/types";
import { MemoryRepository } from "@/lib/core/repository/memory-repository";

export class MasterDataStoreManager {
  private initialized = false;

  readonly companies = new MemoryRepository<CompanyRecord>();

  readonly plants = new MemoryRepository<PlantRecord>();

  readonly areas = new MemoryRepository<AreaRecord>();

  readonly departments = new MemoryRepository<DepartmentRecord>();

  readonly buildings = new MemoryRepository<BuildingRecord>();

  readonly utilities = new MemoryRepository<UtilityRecord>();

  readonly systems = new MemoryRepository<SystemRecord>();

  readonly equipmentCategories = new MemoryRepository<EquipmentCategoryRecord>();

  readonly equipmentTypes = new MemoryRepository<EquipmentTypeRecord>();

  readonly equipment = new MemoryRepository<EquipmentRecord>();

  readonly equipmentTags = new MemoryRepository<EquipmentTagRecord>();

  initialize(): MasterDataStoreSnapshot {
    if (this.initialized && this.companies.count() > 0) {
      return this.snapshot();
    }

    const stored = this.loadFromStorage();
    const data = stored ?? seedMasterDataStore();
    this.seed(data);
    this.initialized = true;

    if (!stored) {
      this.persist();
    }

    return data;
  }

  seed(data: MasterDataStoreSnapshot): void {
    this.companies.seed(data.companies);
    this.plants.seed(data.plants);
    this.areas.seed(data.areas);
    this.departments.seed(data.departments);
    this.buildings.seed(data.buildings);
    this.utilities.seed(data.utilities);
    this.systems.seed(data.systems);
    this.equipmentCategories.seed(data.equipmentCategories);
    this.equipmentTypes.seed(data.equipmentTypes);
    this.equipment.seed(data.equipment);
    this.equipmentTags.seed(data.equipmentTags);
    this.initialized = true;
  }

  snapshot(): MasterDataStoreSnapshot {
    return {
      companies: this.companies.snapshot(),
      plants: this.plants.snapshot(),
      areas: this.areas.snapshot(),
      departments: this.departments.snapshot(),
      buildings: this.buildings.snapshot(),
      utilities: this.utilities.snapshot(),
      systems: this.systems.snapshot(),
      equipmentCategories: this.equipmentCategories.snapshot(),
      equipmentTypes: this.equipmentTypes.snapshot(),
      equipment: this.equipment.snapshot(),
      equipmentTags: this.equipmentTags.snapshot(),
    };
  }

  persist(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(MASTER_DATA_STORAGE_KEY, JSON.stringify(this.snapshot()));
    } catch {
      // memory only
    }
  }

  private loadFromStorage(): MasterDataStoreSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(MASTER_DATA_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as MasterDataStoreSnapshot;
    } catch {
      return null;
    }
  }
}

let storeInstance: MasterDataStoreManager | null = null;

export function getMasterDataStore(): MasterDataStoreManager {
  if (!storeInstance) {
    storeInstance = new MasterDataStoreManager();
    storeInstance.initialize();
  }
  return storeInstance;
}
