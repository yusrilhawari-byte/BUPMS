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
import { resolveEquipmentTypeId } from "@/features/master-data/utils/equipment-types";
import { equipmentService } from "@/features/master-data/services/equipment-service";
import { useMasterDataReference } from "@/features/master-data/hooks/use-master-data";
import { validateEquipment } from "@/features/master-data/validators";

type EquipmentEditPageProps = {
  equipmentId: string;
};

export function EquipmentEditPage({ equipmentId }: EquipmentEditPageProps) {
  const router = useRouter();
  const { user, isLoading } = useUser();
  const reference = useMasterDataReference();
  const existing = useMemo(() => equipmentService.findById(equipmentId), [equipmentId]);

  const [values, setValues] = useState<EquipmentFormValues | null>(
    existing
      ? {
          plantId: existing.plantId,
          areaId: existing.areaId,
          departmentId: existing.departmentId,
          utilityId: existing.utilityId,
          systemId: existing.systemId,
          categoryId: existing.categoryId,
          typeId: resolveEquipmentTypeId(existing.typeId),
          tagNumber: existing.tagNumber,
          name: existing.name,
          description: existing.description,
          manufacturer: existing.manufacturer,
          model: existing.model,
          serialNumber: existing.serialNumber,
          commissioningDate: existing.commissioningDate,
          capacity: existing.capacity,
          unit: existing.unit,
          location: existing.location,
          equipmentStatus: existing.equipmentStatus,
        }
      : null
  );
  const [errors, setErrors] = useState<Partial<Record<keyof EquipmentFormValues, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredAreas = useMemo(
    () => reference.areas.filter((area) => area.plantId === values?.plantId),
    [reference.areas, values?.plantId]
  );
  const filteredDepartments = useMemo(
    () => reference.departments.filter((dept) => dept.plantId === values?.plantId),
    [reference.departments, values?.plantId]
  );
  const filteredUtilities = useMemo(
    () => reference.utilities.filter((utility) => utility.plantId === values?.plantId),
    [reference.utilities, values?.plantId]
  );
  const filteredSystems = useMemo(
    () => reference.systems.filter((system) => system.plantId === values?.plantId),
    [reference.systems, values?.plantId]
  );
  const filteredTypes = useMemo(
    () =>
      values?.categoryId
        ? reference.types.filter((type) => type.categoryId === values.categoryId)
        : reference.types,
    [reference.types, values?.categoryId]
  );

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.masterDataUpdate}>
      {isLoading || !user || !values ? (
        <LoadingState label="Loading equipment…" />
      ) : (
        <AppShell
          title="Edit Equipment"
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
              submitLabel="Save Changes"
              onChange={(field, value) => setValues((current) => ({ ...current!, [field]: value }))}
              onSubmit={() => {
                const validation = validateEquipment(values);
                if (!validation.success) {
                  setErrors(validation.errors as Partial<Record<keyof EquipmentFormValues, string>>);
                  return;
                }
                setIsSubmitting(true);
                try {
                  equipmentService.update(equipmentId, { ...values, buildingId: null });
                  router.push(MASTER_DATA_ROUTES.equipmentDetail(equipmentId));
                } catch (error) {
                  setErrors({
                    tagNumber: error instanceof Error ? error.message : "Unable to update equipment.",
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
