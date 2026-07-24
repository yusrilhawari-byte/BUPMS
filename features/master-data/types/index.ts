/** Lifecycle status for all master data records. */
export type MasterDataStatus = "active" | "inactive" | "deactivated" | "archived";

export type CompanyRecord = {
  id: string;
  code: string;
  name: string;
  description: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string | null;
};

export type PlantRecord = {
  id: string;
  companyId: string;
  code: string;
  name: string;
  description: string;
  location: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string | null;
};

export type AreaRecord = {
  id: string;
  plantId: string;
  code: string;
  name: string;
  description: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string | null;
};

export type DepartmentRecord = {
  id: string;
  plantId: string;
  areaId: string;
  code: string;
  name: string;
  description: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string | null;
};

export type BuildingRecord = {
  id: string;
  plantId: string;
  areaId: string;
  code: string;
  name: string;
  description: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string | null;
};

export type UtilityType =
  | "boiler-house"
  | "steam-header"
  | "water-treatment"
  | "fuel-system"
  | "electrical"
  | "instrument-air";

export type UtilityRecord = {
  id: string;
  plantId: string;
  areaId: string;
  departmentId: string;
  code: string;
  name: string;
  utilityType: UtilityType;
  description: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string | null;
};

export type SystemRecord = {
  id: string;
  plantId: string;
  areaId: string;
  utilityId: string;
  code: string;
  name: string;
  description: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string | null;
};

export type EquipmentCategoryRecord = {
  id: string;
  code: string;
  name: string;
  description: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
};

export type EquipmentTypeRecord = {
  id: string;
  categoryId: string;
  code: string;
  name: string;
  description: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
};

export type EquipmentStatus = "operational" | "standby" | "maintenance" | "out-of-service" | "decommissioned";

export type EquipmentRecord = {
  id: string;
  companyId: string;
  plantId: string;
  areaId: string;
  departmentId: string;
  utilityId: string;
  systemId: string;
  buildingId?: string | null;
  categoryId: string;
  typeId: string;
  code: string;
  tagNumber: string;
  name: string;
  description: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
  commissioningDate: string;
  capacity: number;
  unit: string;
  location: string;
  equipmentStatus: EquipmentStatus;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string | null;
};

export type EquipmentTagRecord = {
  id: string;
  equipmentId: string;
  tagNumber: string;
  description: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string | null;
};

export type MasterDataStoreSnapshot = {
  companies: CompanyRecord[];
  plants: PlantRecord[];
  areas: AreaRecord[];
  departments: DepartmentRecord[];
  buildings: BuildingRecord[];
  utilities: UtilityRecord[];
  systems: SystemRecord[];
  equipmentCategories: EquipmentCategoryRecord[];
  equipmentTypes: EquipmentTypeRecord[];
  equipment: EquipmentRecord[];
  equipmentTags: EquipmentTagRecord[];
};

export type HierarchyNode = {
  id: string;
  type: HierarchyNodeType;
  label: string;
  code: string;
  status: MasterDataStatus;
  children: HierarchyNode[];
};

export type HierarchyNodeType =
  | "company"
  | "plant"
  | "area"
  | "department"
  | "utility"
  | "system"
  | "equipment"
  | "equipment-tag";

export type EquipmentDetailView = EquipmentRecord & {
  companyName: string;
  plantName: string;
  areaName: string;
  departmentName: string;
  utilityName: string;
  systemName: string;
  categoryName: string;
  typeName: string;
  tags: EquipmentTagRecord[];
};

export type SearchResultItem = {
  id: string;
  entityType: HierarchyNodeType;
  label: string;
  code: string;
  path: string;
  status: MasterDataStatus;
};

export type ListQuery = {
  search?: string;
  status?: MasterDataStatus | "all";
  plantId?: string;
  areaId?: string;
  utilityId?: string;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: "asc" | "desc";
};

export type PaginatedList<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};
