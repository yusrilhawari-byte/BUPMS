"use client";

import { useCallback, useMemo, useState } from "react";

import type { AuthUser } from "@/features/auth/types";
import { equipmentService } from "@/features/master-data/services/equipment-service";
import { areaService } from "@/features/master-data/services/area-service";
import { productionLogsheetService } from "@/features/production-logsheet/services";
import { getLogsheetRuntime } from "@/features/production-logsheet/runtime/logsheet-runtime";
import type { InspectionMission } from "@/features/production-logsheet/types";
import { mapAuthRoleToResponsibleRole } from "@/features/production-logsheet/utils/shift-mapper";

export function useProductionLogsheet(user: AuthUser | null) {
  const [mission, setMission] = useState<InspectionMission | null>(null);
  const [equipmentId, setEquipmentId] = useState<string>("");
  const [areaFilter, setAreaFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const runtime = useMemo(() => getLogsheetRuntime(), [mission?.updatedAt]);

  const equipmentOptions = useMemo(() => {
    let items = equipmentService.list({ status: "active", pageSize: 100 }).items;
    if (areaFilter !== "all") {
      items = items.filter((eq) => eq.areaId === areaFilter);
    }
    if (search.trim()) {
      const term = search.toLowerCase();
      items = items.filter(
        (eq) =>
          eq.name.toLowerCase().includes(term) ||
          eq.tagNumber.toLowerCase().includes(term)
      );
    }
    return items;
  }, [areaFilter, search]);

  const areaOptions = useMemo(
    () => areaService.list({ status: "active", pageSize: 50 }).items,
    []
  );

  const generateMission = useCallback(async () => {
    if (!user || !equipmentId) return;
    setIsBusy(true);
    setError(null);
    try {
      const responsibleRole = mapAuthRoleToResponsibleRole(user.roleId);
      const created = productionLogsheetService.generateMission({
        equipmentId,
        userId: user.id,
        userName: user.fullName,
        plantId: user.plantId,
        areaId: user.areaId,
        responsibleRole,
      });
      const started = productionLogsheetService.startMission(created.id);
      setMission(started);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate mission.");
    } finally {
      setIsBusy(false);
    }
  }, [user, equipmentId]);

  const resumeExisting = useCallback(
    (missionId: string) => {
      setIsBusy(true);
      setError(null);
      try {
        const resumed = productionLogsheetService.resumeMission(missionId);
        setMission(resumed);
        setEquipmentId(resumed.equipmentId);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to resume mission.");
      } finally {
        setIsBusy(false);
      }
    },
    []
  );

  const startMission = useCallback(() => {
    if (!mission) return;
    setMission(productionLogsheetService.startMission(mission.id));
  }, [mission]);

  const pauseMission = useCallback(() => {
    if (!mission) return;
    setMission(productionLogsheetService.pauseMission(mission.id));
  }, [mission]);

  const completeMission = useCallback(() => {
    if (!mission) return;
    setIsBusy(true);
    setError(null);
    try {
      setMission(productionLogsheetService.completeMission(mission.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to complete mission.");
    } finally {
      setIsBusy(false);
    }
  }, [mission]);

  const submitValue = useCallback(
    (itemId: string, value: string | number | boolean | null) => {
      if (!mission || !user) return;
      setIsBusy(true);
      setError(null);
      try {
        setMission(
          productionLogsheetService.submitItemValue({
            missionId: mission.id,
            itemId,
            value,
            userId: user.id,
            userName: user.fullName,
          })
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Validation failed.");
      } finally {
        setIsBusy(false);
      }
    },
    [mission, user]
  );

  const skipItem = useCallback(
    (itemId: string, reason: string) => {
      if (!mission || !user) return;
      setIsBusy(true);
      setError(null);
      try {
        setMission(
          productionLogsheetService.skipItem({
            missionId: mission.id,
            itemId,
            reason,
            userId: user.id,
            userName: user.fullName,
          })
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to skip item.");
      } finally {
        setIsBusy(false);
      }
    },
    [mission, user]
  );

  const recentMissions = useMemo(() => {
    if (!user) return [];
    return productionLogsheetService.listMissions({ userId: user.id }).slice(0, 5);
  }, [user, mission?.updatedAt]);

  return {
    mission,
    runtime,
    equipmentId,
    setEquipmentId,
    equipmentOptions,
    areaFilter,
    setAreaFilter,
    areaOptions,
    search,
    setSearch,
    error,
    isBusy,
    generateMission,
    resumeExisting,
    startMission,
    pauseMission,
    completeMission,
    submitValue,
    skipItem,
    recentMissions,
    clearMission: () => setMission(null),
  };
}
