import type { EquipmentRecord } from "@/features/master-data/types";
import { equipmentService } from "@/features/master-data/services/equipment-service";
import type { RouteOrderEntry } from "@/features/production-logsheet/constants/route-order";

export function resolveEquipmentForRouteEntry(
  entry: RouteOrderEntry,
  candidates: EquipmentRecord[],
  usedIds: Set<string>
): EquipmentRecord | null {
  const available = candidates.filter((eq) => !usedIds.has(eq.id));

  if (entry.match.tagNumber) {
    const byTag = available.find((eq) => eq.tagNumber === entry.match.tagNumber);
    if (byTag) return byTag;
  }

  if (entry.match.nameIncludes) {
    const term = entry.match.nameIncludes.toLowerCase();
    const byName = available.find((eq) => eq.name.toLowerCase().includes(term));
    if (byName) return byName;
  }

  if (entry.match.typeId) {
    const byType = available.find((eq) => eq.typeId.includes(entry.match.typeId!.replace("eq-type-", "")));
    if (byType) return byType;
  }

  return null;
}

export function resolveRouteEquipment(
  plantId: string,
  areaId: string,
  order: RouteOrderEntry[]
): Array<{ entry: RouteOrderEntry; equipment: EquipmentRecord | null }> {
  const candidates = equipmentService
    .list({ status: "active", pageSize: 200 })
    .items.filter((eq) => eq.plantId === plantId && eq.areaId === areaId);

  const usedIds = new Set<string>();
  const resolved: Array<{ entry: RouteOrderEntry; equipment: EquipmentRecord | null }> = [];

  for (const entry of order) {
    const equipment = resolveEquipmentForRouteEntry(entry, candidates, usedIds);
    if (equipment) usedIds.add(equipment.id);
    resolved.push({ entry, equipment });
  }

  return resolved;
}
