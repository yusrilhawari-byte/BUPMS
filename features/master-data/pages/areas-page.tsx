"use client";

import { AppShell } from "@/components/layout/app-shell";
import { PlantSelector } from "@/features/master-data/components/plant-selector";
import { StatusBadge } from "@/features/master-data/components/status-badge";
import { areaService } from "@/features/master-data/services/area-service";
import { plantService } from "@/features/master-data/services/plant-service";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import { useMemo, useState } from "react";

export function AreasPage() {
  const { user, isLoading } = useUser();
  const plants = useMemo(() => plantService.list().items, []);
  const [plantId, setPlantId] = useState(plants[0]?.id ?? "");
  const areas = useMemo(
    () => (plantId ? areaService.listByPlant(plantId).items : areaService.list().items),
    [plantId]
  );

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.masterDataRead}>
      {isLoading || !user ? (
        <LoadingState />
      ) : (
        <AppShell
          title="Areas"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mb-4">
            <PlantSelector plants={plants} value={plantId} onChange={setPlantId} />
          </div>
          <div className="overflow-hidden rounded-xl border border-border/60 bg-white">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/30">
                <tr>
                  <th className="px-4 py-3 text-left">Code</th>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {areas.map((area) => (
                  <tr key={area.id}>
                    <td className="px-4 py-3 font-mono text-xs">{area.code}</td>
                    <td className="px-4 py-3 font-medium">{area.name}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={area.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
