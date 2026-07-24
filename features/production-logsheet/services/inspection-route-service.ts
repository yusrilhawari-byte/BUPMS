import { finalizeSnapshotForCheckpoint } from "@/features/engineering-snapshot/bridges/observation-bridge";
import {
  buildInspectionRoute,
  syncCheckpointFromMission,
} from "@/features/production-logsheet/builders/route-builder";
import { refreshRouteProgress } from "@/features/production-logsheet/utils/checkpoint-progress";
import { getLogsheetStore } from "@/features/production-logsheet/repositories";
import { productionLogsheetService } from "@/features/production-logsheet/services/production-logsheet-service";
import { updateLogsheetRuntime } from "@/features/production-logsheet/runtime/logsheet-runtime";
import type {
  GenerateRouteInput,
  InspectionCheckpoint,
  InspectionRoute,
  RouteProgress,
  RouteQuery,
  SkipCheckpointInput,
} from "@/features/production-logsheet/types/route";
import { nowIso } from "@/features/production-logsheet/utils";

class InspectionRouteService {
  private get repository() {
    return getLogsheetStore().routes;
  }

  private persist() {
    getLogsheetStore().persist();
  }

  generateRoute(input: GenerateRouteInput): InspectionRoute {
    const route = buildInspectionRoute(input);
    this.repository.create(route);
    this.persist();
    updateLogsheetRuntime({
      currentUserId: input.userId,
      currentUserName: input.userName,
      currentRouteId: route.id,
      currentCheckpointId: route.checkpoints[0]?.id ?? null,
      currentEquipmentId: route.checkpoints[0]?.equipmentId ?? null,
    });
    return route;
  }

  findRoute(id: string): InspectionRoute | null {
    return this.repository.findById(id);
  }

  listRoutes(query: RouteQuery = {}): InspectionRoute[] {
    let routes = this.repository.findAll();

    if (query.plantId) routes = routes.filter((r) => r.plantId === query.plantId);
    if (query.areaId) routes = routes.filter((r) => r.areaId === query.areaId);
    if (query.shift) routes = routes.filter((r) => r.shift === query.shift);
    if (query.status && query.status !== "all") {
      routes = routes.filter((r) => r.status === query.status);
    }
    if (query.userId) routes = routes.filter((r) => r.createdBy === query.userId);

    return routes.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  startRoute(id: string): InspectionRoute {
    const route = this.requireRoute(id);
    if (route.status === "completed") {
      throw new Error("Route already completed.");
    }

    const checkpoints = route.checkpoints.map((cp, index) => ({
      ...cp,
      status:
        index === route.currentCheckpointIndex
          ? ("in-progress" as const)
          : cp.status === "completed" || cp.status === "skipped"
            ? cp.status
            : ("ready" as const),
    }));

    const updated = refreshRouteProgress({
      ...route,
      checkpoints: this.syncCheckpoints(checkpoints),
      status: "in-progress",
      startedAt: route.startedAt ?? nowIso(),
      updatedAt: nowIso(),
    });

    this.repository.update(updated);
    this.persist();
    this.updateRuntimeFromRoute(updated);
    return updated;
  }

  resumeRoute(id: string): InspectionRoute {
    const route = this.requireRoute(id);
    if (route.status === "completed") {
      throw new Error("Route already completed.");
    }
    return this.startRoute(id);
  }

  completeCheckpoint(routeId: string, checkpointId?: string): InspectionRoute {
    const route = this.requireRoute(routeId);
    const index =
      checkpointId != null
        ? route.checkpoints.findIndex((cp) => cp.id === checkpointId)
        : route.currentCheckpointIndex;

    if (index < 0) throw new Error("Checkpoint not found.");

    const checkpoint = route.checkpoints[index];
    let checkpoints = [...route.checkpoints];

    if (checkpoint.missionId) {
      const mission = productionLogsheetService.findMission(checkpoint.missionId);
      if (mission && mission.items.length > 0) {
        const pendingRequired = mission.items.filter(
          (item) => item.required && item.status === "pending"
        );
        if (pendingRequired.length > 0) {
          throw new Error(
            `${pendingRequired.length} required item(s) still pending at this checkpoint.`
          );
        }
      }
      if (mission && mission.status !== "completed") {
        productionLogsheetService.completeMission(checkpoint.missionId);
      }
    }

    checkpoints[index] = {
      ...this.syncCheckpoint(checkpoint),
      status: "completed",
      completedAt: nowIso(),
    };

    let updated = refreshRouteProgress({
      ...route,
      checkpoints,
      updatedAt: nowIso(),
    });

    this.repository.update(updated);
    this.persist();

    if (checkpoint.missionId) {
      finalizeSnapshotForCheckpoint({
        missionId: checkpoint.missionId,
        checkpointId: checkpoint.id,
      });
    }

    if (index === route.currentCheckpointIndex && index < route.checkpoints.length - 1) {
      return this.goNext(routeId);
    }

    if (updated.progress.remaining === 0) {
      updated = refreshRouteProgress({
        ...updated,
        status: "completed",
        completedAt: nowIso(),
      });
      this.repository.update(updated);
      this.persist();
    }

    this.updateRuntimeFromRoute(updated);
    return updated;
  }

  skipCheckpoint(input: SkipCheckpointInput): InspectionRoute {
    const route = this.requireRoute(input.routeId);
    const index = route.checkpoints.findIndex((cp) => cp.id === input.checkpointId);
    if (index < 0) throw new Error("Checkpoint not found.");

    const checkpoints = [...route.checkpoints];
    checkpoints[index] = {
      ...checkpoints[index],
      status: "skipped",
      skippedReason: input.reason,
      completedAt: nowIso(),
    };

    const updated = refreshRouteProgress({
      ...route,
      checkpoints,
      updatedAt: nowIso(),
    });

    this.repository.update(updated);
    this.persist();

    if (index === route.currentCheckpointIndex && route.currentCheckpointIndex < route.checkpoints.length - 1) {
      return this.goNext(input.routeId);
    }

    this.updateRuntimeFromRoute(updated);
    return updated;
  }

  goNext(routeId: string): InspectionRoute {
    const route = this.requireRoute(routeId);
    if (route.currentCheckpointIndex >= route.checkpoints.length - 1) {
      const completed = refreshRouteProgress({
        ...route,
        status: "completed",
        completedAt: nowIso(),
      });
      this.repository.update(completed);
      this.persist();
      return completed;
    }

    const nextIndex = route.currentCheckpointIndex + 1;
    const checkpoints = route.checkpoints.map((cp, i) => ({
      ...cp,
      status:
        i === nextIndex
          ? ("in-progress" as const)
          : cp.status === "completed" || cp.status === "skipped"
            ? cp.status
            : i < nextIndex
              ? cp.status
              : ("ready" as const),
    }));

    const updated = refreshRouteProgress({
      ...route,
      checkpoints: this.syncCheckpoints(checkpoints),
      currentCheckpointIndex: nextIndex,
      status: "in-progress",
      updatedAt: nowIso(),
    });

    this.repository.update(updated);
    this.persist();
    this.updateRuntimeFromRoute(updated);
    return updated;
  }

  goPrevious(routeId: string): InspectionRoute {
    const route = this.requireRoute(routeId);
    if (route.currentCheckpointIndex <= 0) return route;

    const prevIndex = route.currentCheckpointIndex - 1;
    const checkpoints = route.checkpoints.map((cp, i) => ({
      ...cp,
      status: i === prevIndex ? ("in-progress" as const) : cp.status,
    }));

    const updated = refreshRouteProgress({
      ...route,
      checkpoints,
      currentCheckpointIndex: prevIndex,
      status: "in-progress",
      updatedAt: nowIso(),
    });

    this.repository.update(updated);
    this.persist();
    this.updateRuntimeFromRoute(updated);
    return updated;
  }

  getCurrentCheckpoint(routeId: string): InspectionCheckpoint | null {
    const route = this.requireRoute(routeId);
    return route.checkpoints[route.currentCheckpointIndex] ?? null;
  }

  getRouteProgress(routeId: string): RouteProgress {
    return this.requireRoute(routeId).progress;
  }

  refreshRouteFromMissions(routeId: string): InspectionRoute {
    const route = this.requireRoute(routeId);
    const checkpoints = route.checkpoints.map((cp) => this.syncCheckpoint(cp));
    const updated = refreshRouteProgress({ ...route, checkpoints, updatedAt: nowIso() });
    this.repository.update(updated);
    this.persist();
    return updated;
  }

  private syncCheckpoint(checkpoint: InspectionCheckpoint): InspectionCheckpoint {
    if (!checkpoint.missionId) return checkpoint;
    return syncCheckpointFromMission(checkpoint, checkpoint.missionId);
  }

  private syncCheckpoints(checkpoints: InspectionCheckpoint[]): InspectionCheckpoint[] {
    return checkpoints.map((cp) => this.syncCheckpoint(cp));
  }

  private updateRuntimeFromRoute(route: InspectionRoute): void {
    const current = route.checkpoints[route.currentCheckpointIndex];
    updateLogsheetRuntime({
      currentRouteId: route.id,
      currentCheckpointId: current?.id ?? null,
      currentEquipmentId: current?.equipmentId ?? null,
    });

    if (current?.missionId) {
      productionLogsheetService.activateCheckpointMission(current.missionId);
    } else {
      updateLogsheetRuntime({
        currentMissionId: null,
        currentMissionAccessMode: null,
      });
    }
  }

  private requireRoute(id: string): InspectionRoute {
    const route = this.findRoute(id);
    if (!route) throw new Error("Inspection route not found.");
    return route;
  }
}

export const inspectionRouteService = new InspectionRouteService();
