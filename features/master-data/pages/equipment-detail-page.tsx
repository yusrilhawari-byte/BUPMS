"use client";

import { useMemo, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/features/auth/components/empty-state";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { EquipmentDetail } from "@/features/master-data/components/equipment-detail";
import { equipmentService } from "@/features/master-data/services/equipment-service";

type EquipmentDetailPageProps = {
  equipmentId: string;
};

export function EquipmentDetailPage({ equipmentId }: EquipmentDetailPageProps) {
  const { user, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const [refreshKey, setRefreshKey] = useState(0);

  const equipment = useMemo(
    () => equipmentService.findDetailById(equipmentId),
    [equipmentId, refreshKey]
  );

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.masterDataRead}>
      {isLoading || !user ? (
        <LoadingState />
      ) : !equipment ? (
        <AppShell
          title="Equipment Detail"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <EmptyState title="Equipment not found" description="The requested equipment does not exist." />
        </AppShell>
      ) : (
        <AppShell
          title="Equipment Detail"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto max-w-4xl">
            <EquipmentDetail
              equipment={equipment}
              canManage={hasPermission(AUTH_PERMISSIONS.masterDataUpdate)}
              onArchive={() => {
                if (hasPermission(AUTH_PERMISSIONS.masterDataArchive)) {
                  equipmentService.archive(equipmentId);
                  setRefreshKey((k) => k + 1);
                }
              }}
              onRestore={() => {
                if (hasPermission(AUTH_PERMISSIONS.masterDataRestore)) {
                  equipmentService.restore(equipmentId);
                  setRefreshKey((k) => k + 1);
                }
              }}
            />
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
