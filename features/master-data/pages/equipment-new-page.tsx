"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import {
  EquipmentForm,
  type EquipmentFormValues,
} from "@/features/master-data/components/equipment-form";
import { MASTER_DATA_ROUTES } from "@/features/master-data/constants";
import { SEED_IDS } from "@/features/master-data/repositories/master-data-seed";
import { equipmentService } from "@/features/master-data/services/equipment-service";
import { useMasterDataReference } from "@/features/master-data/hooks/use-master-data";
import { validateEquipment } from "@/features/master-data/validators";

const initialValues: EquipmentFormValues = {
  plantId: SEED_IDS.plantA,
  areaId: SEED_IDS.areaBoilerHouse,
  departmentId: SEED_IDS.deptUtility,
  utilityId: SEED_IDS.utilityBoilerHouse,
  systemId: SEED_IDS.systemBoiler1,
  categoryId: "eq-cat-ht",
  typeId: "eq-type-boiler",
  tagNumber: "",
  name: "",
  description: "",
  manufacturer: "",
  model: "",
  serialNumber: "",
  commissioningDate: new Date().toISOString().slice(0, 10),
  capacity: 0,
  unit: "TPH",
  location: "",
  equipmentStatus: "operational",
};

export function EquipmentNewPage() {
  const router = useRouter();
  const { user, isLoading } = useUser();
  const reference = useMasterDataReference();
  const [values, setValues] = useState<EquipmentFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof EquipmentFormValues, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredAreas = useMemo(
    () => reference.areas.filter((area) => area.plantId === values.plantId),
    [reference.areas, values.plantId]
  );
  const filteredDepartments = useMemo(
    () => reference.departments.filter((dept) => dept.plantId === values.plantId),
    [reference.departments, values.plantId]
  );
  const filteredUtilities = useMemo(
    () => reference.utilities.filter((utility) => utility.plantId === values.plantId),
    [reference.utilities, values.plantId]
  );
  const filteredSystems = useMemo(
    () => reference.systems.filter((system) => system.plantId === values.plantId),
    [reference.systems, values.plantId]
  );
  const filteredTypes = useMemo(
    () =>
      values.categoryId
        ? reference.types.filter((type) => type.categoryId === values.categoryId)
        : reference.types,
    [reference.types, values.categoryId]
  );

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.masterDataCreate}>
      {isLoading || !user ? (
        <LoadingState />
      ) : (
        <AppShell
          title="New Equipment"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto max-w-4xl">
            <EquipmentForm
              values={values}
              errors={errors}
              plants={reference.plants.map((p) => ({ id: p.id, name: p.name }))}
              areas={filteredAreas.map((a) => ({ id: a.id, name: a.name }))}
              departments={filteredDepartments.map((d) => ({ id: d.id, name: d.name }))}
              utilities={filteredUtilities.map((u) => ({ id: u.id, name: u.name }))}
              systems={filteredSystems.map((s) => ({ id: s.id, name: s.name }))}
              categories={reference.categories.map((c) => ({ id: c.id, name: c.name }))}
              types={filteredTypes.map((t) => ({ id: t.id, name: t.name }))}
              isSubmitting={isSubmitting}
              submitLabel="Create Equipment"
              onChange={(field, value) => setValues((current) => ({ ...current, [field]: value }))}
              onSubmit={() => {
                const validation = validateEquipment(values);
                if (!validation.success) {
                  setErrors(validation.errors as Partial<Record<keyof EquipmentFormValues, string>>);
                  return;
                }
                setIsSubmitting(true);
                try {
                  const created = equipmentService.create({
                    ...values,
                    buildingId: null,
                  });
                  router.push(MASTER_DATA_ROUTES.equipmentDetail(created.id));
                } catch (error) {
                  setErrors({
                    tagNumber: error instanceof Error ? error.message : "Unable to create equipment.",
                  });
                } finally {
                  setIsSubmitting(false);
                }
              }}
            />
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
