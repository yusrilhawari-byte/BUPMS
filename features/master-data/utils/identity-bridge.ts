import type { AuthUser } from "@/features/auth/types";
import { getMasterDataStore } from "@/features/master-data/repositories/master-data-store";
import type { AreaRecord, PlantRecord } from "@/features/master-data/types";

/** Maps identity department IDs to master-data department IDs. */
const DEPARTMENT_ID_MAP: Record<string, string> = {
  "dept-operations": "dept-operations-md",
  "dept-engineering": "dept-operations-md",
  "dept-utility": "dept-utility-md",
};

export function resolveMasterDepartmentId(identityDepartmentId: string): string {
  return DEPARTMENT_ID_MAP[identityDepartmentId] ?? identityDepartmentId;
}

export function getPlantsForUser(user: AuthUser): PlantRecord[] {
  const store = getMasterDataStore();
  const plants = store.plants.findAll() as PlantRecord[];

  if (user.roleId === "auth-role-administrator") {
    return plants.filter((plant) => plant.status === "active");
  }

  return plants.filter(
    (plant) =>
      plant.status === "active" &&
      (user.plantId === plant.id || user.plantId === plant.id)
  );
}

export function getAreasForUser(user: AuthUser, plantId?: string): AreaRecord[] {
  const store = getMasterDataStore();
  let areas = store.areas.findAll() as AreaRecord[];

  if (plantId) {
    areas = areas.filter((area) => area.plantId === plantId);
  }

  if (user.roleId === "auth-role-administrator") {
    return areas.filter((area) => area.status === "active");
  }

  return areas.filter(
    (area) => area.status === "active" && (user.areaId === area.id || user.areaId === area.id)
  );
}

export function findEquipmentByTag(tagNumber: string) {
  const store = getMasterDataStore();
  return (
    store.equipment
      .findAll()
      .find((item) => item.tagNumber.toLowerCase() === tagNumber.toLowerCase()) ?? null
  );
}

export function getMasterDataSnapshot() {
  return getMasterDataStore().snapshot();
}
