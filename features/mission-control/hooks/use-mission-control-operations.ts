"use client";

import { useCallback, useEffect, useState } from "react";

import type { MissionControlOperationsReadModel } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";
import {
  getMissionControlOperations,
  refreshMissionControlOperations,
} from "@/features/platform-integration/services/mission-control-operations.service";

/** Hook to consume Mission Control operations read model. */
export function useMissionControlOperations() {
  const [operations, setOperations] = useState<MissionControlOperationsReadModel | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const load = useCallback(() => {
    setOperations(getMissionControlOperations());
  }, []);

  const refresh = useCallback(() => {
    setIsRefreshing(true);
    window.setTimeout(() => {
      setOperations(refreshMissionControlOperations());
      setIsRefreshing(false);
    }, 150);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return {
    operations,
    isRefreshing,
    refresh,
    reload: load,
  };
}
