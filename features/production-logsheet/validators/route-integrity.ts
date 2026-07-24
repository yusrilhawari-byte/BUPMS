import { BOILER_HOUSE_ROUTE_ORDER } from "@/features/production-logsheet/constants/route-order";
import type { InspectionRoute } from "@/features/production-logsheet/types/route";

export function validateInspectionRouteIntegrity(route: InspectionRoute): void {
  const expectedCheckpointCount = BOILER_HOUSE_ROUTE_ORDER.length;

  if (route.checkpoints.length !== expectedCheckpointCount) {
    throw new Error(
      `Inspection route is incomplete: expected ${expectedCheckpointCount} checkpoints but generated ${route.checkpoints.length}.`
    );
  }

  if (route.checkpointCount !== route.checkpoints.length) {
    throw new Error(
      `Route metadata mismatch: checkpointCount is ${route.checkpointCount} but route contains ${route.checkpoints.length} checkpoints.`
    );
  }

  const unresolved = route.checkpoints.filter((checkpoint) => !checkpoint.missionId);
  if (unresolved.length > 0) {
    const labels = unresolved.map((checkpoint) => checkpoint.equipmentName).join(", ");
    throw new Error(
      `Inspection route cannot start: ${unresolved.length} checkpoint(s) missing equipment binding (${labels}).`
    );
  }

  const empty = route.checkpoints.filter((checkpoint) => checkpoint.missionItems.length === 0);
  if (empty.length > 0) {
    const labels = empty.map((checkpoint) => checkpoint.equipmentName).join(", ");
    throw new Error(
      `Inspection route cannot start: ${empty.length} checkpoint(s) have no inspection items (${labels}).`
    );
  }
}
