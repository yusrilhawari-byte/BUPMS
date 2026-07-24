"use client";

import { useRouter } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { InputField } from "@/components/ui/input-field";
import { EmptyState } from "@/features/auth/components/empty-state";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { EquipmentTable } from "@/features/master-data/components/equipment-table";
import { PlantSelector } from "@/features/master-data/components/plant-selector";
import { MASTER_DATA_ROUTES } from "@/features/master-data/constants";
import { useEquipmentSearch, useMasterDataReference } from "@/features/master-data/hooks/use-master-data";

export function EquipmentListPage() {
  const router = useRouter();
  const { user, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const reference = useMasterDataReference();
  const { results, setSearch, setPlantFilter, setPage, query } = useEquipmentSearch();

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.masterDataRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading equipment…" />
      ) : (
        <AppShell
          title="Equipment Registry"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4">
            <div className="flex flex-wrap items-end gap-4">
              <div className="min-w-[240px] flex-1">
                <InputField
                  id="equipmentSearch"
                  label="Search"
                  placeholder="Tag, name, manufacturer…"
                  value={query.search ?? ""}
                  onChange={setSearch}
                />
              </div>
              <PlantSelector
                plants={reference.plants}
                value={query.plantId ?? ""}
                onChange={setPlantFilter}
              />
            </div>

            {results.items.length === 0 ? (
              <EmptyState
                title="No equipment found"
                description="Add equipment to the registry to get started."
                actionLabel="Add Equipment"
                onAction={() => router.push(MASTER_DATA_ROUTES.equipmentNew)}
              />
            ) : (
              <>
                <EquipmentTable
                  equipment={results.items}
                  canManage={hasPermission(AUTH_PERMISSIONS.masterDataCreate)}
                />
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>
                    Page {results.page} of {results.totalPages} ({results.total} items)
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={results.page <= 1}
                      className="rounded-md border px-3 py-1 disabled:opacity-50"
                      onClick={() => setPage(results.page - 1)}
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={results.page >= results.totalPages}
                      className="rounded-md border px-3 py-1 disabled:opacity-50"
                      onClick={() => setPage(results.page + 1)}
                    >
                      Next
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
