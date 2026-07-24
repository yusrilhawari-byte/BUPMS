"use client";

import { useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { StatusBadge } from "@/features/master-data/components/status-badge";
import {
  MasterRecordForm,
  type MasterRecordFormValues,
} from "@/features/master-data/components/master-record-form";
import { plantService } from "@/features/master-data/services/plant-service";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { useMemo } from "react";
import { SEED_IDS } from "@/features/master-data/repositories/master-data-seed";
import { validatePlant } from "@/features/master-data/validators";

const emptyForm: MasterRecordFormValues = { code: "", name: "", description: "" };

export function PlantsPage() {
  const { user, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const [refreshKey, setRefreshKey] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [formValues, setFormValues] = useState<MasterRecordFormValues>(emptyForm);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof MasterRecordFormValues, string>>>({});
  const [location, setLocation] = useState("");

  const plants = useMemo(() => plantService.list().items, [refreshKey]);
  const canCreate = hasPermission(AUTH_PERMISSIONS.masterDataCreate);

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.masterDataRead}>
      {isLoading || !user ? (
        <LoadingState />
      ) : (
        <AppShell
          title="Plants"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-4">
            {canCreate && showForm ? (
              <MasterRecordForm
                title="Create Plant"
                values={formValues}
                errors={formErrors}
                submitLabel="Create Plant"
                onChange={(field, value) =>
                  setFormValues((current) => ({ ...current, [field]: value }))
                }
                onCancel={() => setShowForm(false)}
                extraFields={
                  <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                }
                onSubmit={() => {
                  const input = {
                    ...formValues,
                    companyId: SEED_IDS.company,
                    location,
                  };
                  const validation = validatePlant(input);
                  if (!validation.success) {
                    setFormErrors(validation.errors as Partial<Record<keyof MasterRecordFormValues, string>>);
                    return;
                  }
                  plantService.create(input);
                  setShowForm(false);
                  setFormValues(emptyForm);
                  setLocation("");
                  setRefreshKey((k) => k + 1);
                }}
              />
            ) : null}

            <div className="overflow-hidden rounded-xl border border-border/60 bg-white">
              <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
                <h3 className="text-sm font-medium">Plant Registry</h3>
                {canCreate && !showForm ? (
                  <button
                    type="button"
                    className="text-sm font-medium text-primary hover:underline"
                    onClick={() => setShowForm(true)}
                  >
                    Add Plant
                  </button>
                ) : null}
              </div>
              <table className="min-w-full text-sm">
                <thead className="bg-muted/30">
                  <tr>
                    <th className="px-4 py-3 text-left">Code</th>
                    <th className="px-4 py-3 text-left">Name</th>
                    <th className="px-4 py-3 text-left">Location</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {plants.map((plant) => (
                    <tr key={plant.id}>
                      <td className="px-4 py-3 font-mono text-xs">{plant.code}</td>
                      <td className="px-4 py-3 font-medium">{plant.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{plant.location}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={plant.status} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        {hasPermission(AUTH_PERMISSIONS.masterDataArchive) &&
                        plant.status === "active" ? (
                          <button
                            type="button"
                            className="text-xs text-muted-foreground hover:text-foreground"
                            onClick={() => {
                              plantService.archive(plant.id);
                              setRefreshKey((k) => k + 1);
                            }}
                          >
                            Archive
                          </button>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
