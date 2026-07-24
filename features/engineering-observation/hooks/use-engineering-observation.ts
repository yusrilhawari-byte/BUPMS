"use client";

import { useMemo } from "react";

import { engineeringObservationService } from "@/features/engineering-observation/services";
import { getObservationRuntime } from "@/features/engineering-observation/runtime/observation-runtime";
import type { ObservationQuery } from "@/features/engineering-observation/types";

export function useEngineeringObservation(
  query: ObservationQuery = {},
  refreshKey?: string | number
) {
  const runtime = useMemo(() => getObservationRuntime(), [refreshKey]);

  const observations = useMemo(
    () => engineeringObservationService.listObservations(query),
    [query.missionId, query.checkpointId, query.status, query.pipelineOnly, refreshKey]
  );

  const pipelineObservations = useMemo(
    () => engineeringObservationService.listPipelineObservations(query),
    [query.missionId, query.checkpointId, refreshKey]
  );

  const session = useMemo(() => {
    if (!query.missionId) return null;
    return engineeringObservationService.getSession(query.missionId, query.checkpointId);
  }, [query.missionId, query.checkpointId, refreshKey, observations.length]);

  return {
    observations,
    pipelineObservations,
    session,
    runtime,
  };
}
