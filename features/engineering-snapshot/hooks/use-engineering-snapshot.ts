"use client";

import { useMemo } from "react";

import { engineeringSnapshotService } from "@/features/engineering-snapshot/services";
import { getSnapshotRuntime } from "@/features/engineering-snapshot/runtime/snapshot-runtime";
import type { SnapshotQuery } from "@/features/engineering-snapshot/types";

export function useEngineeringSnapshot(query: SnapshotQuery = {}, refreshKey?: string | number) {
  const runtime = useMemo(() => getSnapshotRuntime(), [refreshKey]);

  const snapshots = useMemo(
    () => engineeringSnapshotService.listSnapshots(query),
    [
      query.missionId,
      query.checkpointId,
      query.routeId,
      query.equipmentId,
      query.status,
      refreshKey,
    ]
  );

  const pipelineSnapshots = useMemo(
    () => engineeringSnapshotService.listPipelineSnapshots(query),
    [query.missionId, query.checkpointId, query.equipmentId, refreshKey]
  );

  const activeSnapshot = useMemo(() => {
    if (!query.missionId) return null;
    return engineeringSnapshotService.findActiveSnapshot(
      query.missionId,
      query.checkpointId ?? null
    );
  }, [query.missionId, query.checkpointId, refreshKey, snapshots.length]);

  return { snapshots, pipelineSnapshots, activeSnapshot, runtime };
}
