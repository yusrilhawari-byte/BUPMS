import type {
  EquipmentDetailView,
  EquipmentRecord,
  EquipmentTagRecord,
  HierarchyNode,
  MasterDataStoreSnapshot,
  SearchResultItem,
} from "@/features/master-data/types";
import { getMasterDataStore } from "@/features/master-data/repositories/master-data-store";
import { MASTER_DATA_ROUTES, UTILITY_TYPE_LABELS } from "@/features/master-data/constants";

function findName<T extends { id: string; name: string }>(
  collection: T[],
  id: string
): string {
  return collection.find((item) => item.id === id)?.name ?? "—";
}

export function buildEquipmentDetailView(equipment: EquipmentRecord): EquipmentDetailView {
  const store = getMasterDataStore();
  const tags = store.equipmentTags
    .findAll()
    .filter((tag) => tag.equipmentId === equipment.id) as EquipmentTagRecord[];

  return {
    ...equipment,
    companyName: findName(store.companies.findAll(), equipment.companyId),
    plantName: findName(store.plants.findAll(), equipment.plantId),
    areaName: findName(store.areas.findAll(), equipment.areaId),
    departmentName: findName(store.departments.findAll(), equipment.departmentId),
    utilityName: findName(store.utilities.findAll(), equipment.utilityId),
    systemName: findName(store.systems.findAll(), equipment.systemId),
    categoryName: findName(store.equipmentCategories.findAll(), equipment.categoryId),
    typeName: findName(store.equipmentTypes.findAll(), equipment.typeId),
    tags,
  };
}

export function buildHierarchyTree(): HierarchyNode[] {
  const store = getMasterDataStore();
  const snapshot = store.snapshot();

  return snapshot.companies.map((company) => ({
    id: company.id,
    type: "company" as const,
    label: company.name,
    code: company.code,
    status: company.status,
    children: snapshot.plants
      .filter((plant) => plant.companyId === company.id)
      .map((plant) => buildPlantNode(plant.id, snapshot)),
  }));
}

function buildPlantNode(plantId: string, snapshot: MasterDataStoreSnapshot): HierarchyNode {
  const plant = snapshot.plants.find((item) => item.id === plantId)!;

  return {
    id: plant.id,
    type: "plant",
    label: plant.name,
    code: plant.code,
    status: plant.status,
    children: snapshot.areas
      .filter((area) => area.plantId === plantId)
      .map((area) => ({
        id: area.id,
        type: "area" as const,
        label: area.name,
        code: area.code,
        status: area.status,
        children: snapshot.departments
          .filter((dept) => dept.areaId === area.id)
          .map((dept) => ({
            id: dept.id,
            type: "department" as const,
            label: dept.name,
            code: dept.code,
            status: dept.status,
            children: snapshot.utilities
              .filter((utility) => utility.departmentId === dept.id)
              .map((utility) => ({
                id: utility.id,
                type: "utility" as const,
                label: utility.name,
                code: utility.code,
                status: utility.status,
                children: snapshot.systems
                  .filter((system) => system.utilityId === utility.id)
                  .map((system) => ({
                    id: system.id,
                    type: "system" as const,
                    label: system.name,
                    code: system.code,
                    status: system.status,
                    children: snapshot.equipment
                      .filter((eq) => eq.systemId === system.id)
                      .map((eq) => ({
                        id: eq.id,
                        type: "equipment" as const,
                        label: eq.name,
                        code: eq.tagNumber,
                        status: eq.status,
                        children: snapshot.equipmentTags
                          .filter((tag) => tag.equipmentId === eq.id)
                          .map((tag) => ({
                            id: tag.id,
                            type: "equipment-tag" as const,
                            label: tag.tagNumber,
                            code: tag.tagNumber,
                            status: tag.status,
                            children: [],
                          })),
                      })),
                  })),
              })),
          })),
      })),
  };
}

export function globalSearch(term: string): SearchResultItem[] {
  if (!term.trim()) return [];

  const store = getMasterDataStore();
  const snapshot = store.snapshot();
  const normalized = term.toLowerCase();
  const results: SearchResultItem[] = [];

  const push = (
    entityType: SearchResultItem["entityType"],
    id: string,
    label: string,
    code: string,
    path: string,
    status: SearchResultItem["status"]
  ) => {
    if (
      label.toLowerCase().includes(normalized) ||
      code.toLowerCase().includes(normalized)
    ) {
      results.push({ id, entityType, label, code, path, status });
    }
  };

  snapshot.companies.forEach((item) =>
    push("company", item.id, item.name, item.code, MASTER_DATA_ROUTES.company, item.status)
  );
  snapshot.plants.forEach((item) =>
    push("plant", item.id, item.name, item.code, MASTER_DATA_ROUTES.plants, item.status)
  );
  snapshot.areas.forEach((item) =>
    push("area", item.id, item.name, item.code, MASTER_DATA_ROUTES.areas, item.status)
  );
  snapshot.utilities.forEach((item) =>
    push(
      "utility",
      item.id,
      item.name,
      item.code,
      MASTER_DATA_ROUTES.utilities,
      item.status
    )
  );
  snapshot.equipment.forEach((item) => {
    push(
      "equipment",
      item.id,
      item.name,
      item.tagNumber,
      MASTER_DATA_ROUTES.equipmentDetail(item.id),
      item.status
    );
  });

  return results.slice(0, 50);
}

export function buildBreadcrumb(equipment: EquipmentDetailView): Array<{ label: string; href?: string }> {
  return [
    { label: "Master Data", href: MASTER_DATA_ROUTES.hub },
    { label: equipment.companyName, href: MASTER_DATA_ROUTES.company },
    { label: equipment.plantName, href: MASTER_DATA_ROUTES.plants },
    { label: equipment.areaName, href: MASTER_DATA_ROUTES.areas },
    { label: equipment.utilityName, href: MASTER_DATA_ROUTES.utilities },
    { label: equipment.tagNumber },
  ];
}

export function formatUtilityType(type: string): string {
  return UTILITY_TYPE_LABELS[type] ?? type;
}
