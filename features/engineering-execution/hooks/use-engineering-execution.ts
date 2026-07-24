"use client";

import { useMemo } from "react";

import { engineeringExecutionService } from "@/features/engineering-execution/services";
import { getExecutionRuntime } from "@/features/engineering-execution/runtime/execution-runtime";
import type { ExecutionQuery } from "@/features/engineering-execution/types";

export function useEngineeringExecution(query: ExecutionQuery = {}, refreshKey?: string | number) {
  const runtime = useMemo(() => getExecutionRuntime(), [refreshKey]);

  const executions = useMemo(
    () => engineeringExecutionService.listExecutions(query),
    [
      query.snapshotId,
      query.equipmentId,
      query.missionId,
      query.operatorId,
      query.status,
      refreshKey,
    ]
  );

  const latest = executions[0] ?? null;

  return { executions, latest, runtime };
}
