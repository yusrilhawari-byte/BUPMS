import type { DomainEvent } from "@/lib/core/domain/domain-event";
import { ok, type Result } from "@/lib/core/application/result";
import { missionControlSummaryProjection } from "@/features/platform-runtime/projection-engine/projections/mission-control-summary.projection";
import { missionControlOperationsProjection } from "@/features/platform-runtime/projection-engine/projections/mission-control-operations.projection";
import type {
  Projection,
  ProjectionState,
} from "@/features/platform-runtime/projection-engine/types/projection.types";

/**
 * Orchestrates read-model projections from domain events.
 */
export class ProjectionEngineService {
  private readonly projections = new Map<string, Projection>();

  constructor() {
    this.register(missionControlSummaryProjection);
    this.register(missionControlOperationsProjection);
  }

  register(projection: Projection): void {
    this.projections.set(projection.name, projection);
  }

  bootstrapAll(): Result<void> {
    for (const projection of this.projections.values()) {
      projection.bootstrap?.();
    }

    return ok(undefined, "Projections bootstrapped.");
  }

  apply(event: DomainEvent): Result<void> {
    for (const projection of this.projections.values()) {
      projection.apply(event);
    }

    return ok(undefined, "Event applied to projections.");
  }

  getStatus(): ProjectionState[] {
    return Array.from(this.projections.values()).map((projection) => projection.getState());
  }

  getProjection(name: string): Projection | null {
    return this.projections.get(name) ?? null;
  }
}

export const projectionEngineService = new ProjectionEngineService();
