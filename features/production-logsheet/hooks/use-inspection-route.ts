"use client";

import { useCallback, useMemo, useState } from "react";

import type { AuthUser } from "@/features/auth/types";
import { SEED_IDS } from "@/features/master-data/repositories/master-data-seed";
import {
  inspectionRouteService,
  productionLogsheetService,
} from "@/features/production-logsheet/services";
import { getLogsheetRuntime } from "@/features/production-logsheet/runtime/logsheet-runtime";
import type { InspectionMission } from "@/features/production-logsheet/types";
import type { InspectionRoute } from "@/features/production-logsheet/types/route";
import { mapAuthRoleToResponsibleRole } from "@/features/production-logsheet/utils/shift-mapper";

export function useInspectionRoute(user: AuthUser | null) {
  const [route, setRoute] = useState<InspectionRoute | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const runtime = useMemo(() => getLogsheetRuntime(), [route?.updatedAt]);

  const currentCheckpoint = useMemo(() => {
    if (!route) return null;
    return inspectionRouteService.getCurrentCheckpoint(route.id);
  }, [route]);

  const nextCheckpoint = useMemo(() => {
    if (!route) return null;
    const nextIndex = route.currentCheckpointIndex + 1;
    return route.checkpoints[nextIndex] ?? null;
  }, [route]);

  const currentMission = useMemo((): InspectionMission | null => {
    if (!currentCheckpoint?.missionId) return null;
    return productionLogsheetService.findMission(currentCheckpoint.missionId);
  }, [currentCheckpoint, route?.updatedAt]);

  const missionAccessMode = runtime.currentMissionAccessMode;

  const generateRoute = useCallback(() => {
    if (!user) return;
    setIsBusy(true);
    setError(null);
    try {
      const responsibleRole = mapAuthRoleToResponsibleRole(user.roleId);
      const created = inspectionRouteService.generateRoute({
        plantId: user.plantId || SEED_IDS.plantA,
        areaId: user.areaId || SEED_IDS.areaBoilerHouse,
        userId: user.id,
        userName: user.fullName,
        responsibleRole,
      });
      const started = inspectionRouteService.startRoute(created.id);
      setRoute(started);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate route.");
    } finally {
      setIsBusy(false);
    }
  }, [user]);

  const resumeRoute = useCallback((routeId: string) => {
    setIsBusy(true);
    setError(null);
    try {
      setRoute(inspectionRouteService.resumeRoute(routeId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to resume route.");
    } finally {
      setIsBusy(false);
    }
  }, []);

  const completeCheckpoint = useCallback(() => {
    if (!route || !currentCheckpoint) return;
    setIsBusy(true);
    setError(null);
    try {
      setRoute(inspectionRouteService.completeCheckpoint(route.id, currentCheckpoint.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to complete checkpoint.");
    } finally {
      setIsBusy(false);
    }
  }, [route, currentCheckpoint]);

  const skipCheckpoint = useCallback(
    (reason: string) => {
      if (!route || !currentCheckpoint || !user) return;
      setIsBusy(true);
      setError(null);
      try {
        setRoute(
          inspectionRouteService.skipCheckpoint({
            routeId: route.id,
            checkpointId: currentCheckpoint.id,
            reason,
            userId: user.id,
            userName: user.fullName,
          })
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to skip checkpoint.");
      } finally {
        setIsBusy(false);
      }
    },
    [route, currentCheckpoint, user]
  );

  const goNext = useCallback(() => {
    if (!route) return;
    setIsBusy(true);
    setError(null);
    try {
      setRoute(inspectionRouteService.goNext(route.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to advance route.");
    } finally {
      setIsBusy(false);
    }
  }, [route]);

  const goPrevious = useCallback(() => {
    if (!route) return;
    setIsBusy(true);
    setError(null);
    try {
      setRoute(inspectionRouteService.goPrevious(route.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to go to previous checkpoint.");
    } finally {
      setIsBusy(false);
    }
  }, [route]);

  const submitValue = useCallback(
    (itemId: string, value: string | number | boolean | null) => {
      if (!currentMission || !user || !route) return;
      if (missionAccessMode === "read-only") return;
      setIsBusy(true);
      setError(null);
      try {
        productionLogsheetService.submitItemValue({
          missionId: currentMission.id,
          itemId,
          value,
          userId: user.id,
          userName: user.fullName,
          observationContext: currentCheckpoint
            ? {
                checkpointId: currentCheckpoint.id,
                routeId: route.id,
                equipmentId: currentCheckpoint.equipmentId,
                shift: route.shift,
              }
            : {
                equipmentId: currentMission.equipmentId,
                shift: currentMission.shift,
              },
        });
        setRoute(inspectionRouteService.refreshRouteFromMissions(route.id));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Validation failed.");
      } finally {
        setIsBusy(false);
      }
    },
    [currentMission, user, route, missionAccessMode]
  );

  const skipItem = useCallback(
    (itemId: string, reason: string) => {
      if (!currentMission || !user || !route) return;
      if (missionAccessMode === "read-only") return;
      setIsBusy(true);
      setError(null);
      try {
        productionLogsheetService.skipItem({
          missionId: currentMission.id,
          itemId,
          reason,
          userId: user.id,
          userName: user.fullName,
        });
        setRoute(inspectionRouteService.refreshRouteFromMissions(route.id));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to skip item.");
      } finally {
        setIsBusy(false);
      }
    },
    [currentMission, user, route, missionAccessMode]
  );

  const recentRoutes = useMemo(() => {
    if (!user) return [];
    return inspectionRouteService.listRoutes({ userId: user.id }).slice(0, 5);
  }, [user, route?.updatedAt]);

  return {
    route,
    runtime,
    currentCheckpoint,
    nextCheckpoint,
    currentMission,
    missionAccessMode,
    error,
    isBusy,
    generateRoute,
    resumeRoute,
    completeCheckpoint,
    skipCheckpoint,
    goNext,
    goPrevious,
    submitValue,
    skipItem,
    recentRoutes,
    clearRoute: () => setRoute(null),
  };
}
