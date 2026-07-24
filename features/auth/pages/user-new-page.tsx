"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { UserForm } from "@/features/auth/components/user-form";
import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { AUTH_ROUTES } from "@/features/auth/constants/routes";
import { AUTH_ROLE_IDS } from "@/features/auth/constants/roles";
import {
  DEFAULT_AREA_ID,
  DEFAULT_DEPARTMENT_ID,
  DEFAULT_PLANT_ID,
  DEFAULT_SHIFT_ID,
} from "@/features/identity/constants/identity-config";
import { useUser } from "@/features/auth/hooks/use-user";
import { userService } from "@/features/auth/services/user-service";
import type { CreateUserFormValues } from "@/features/auth/types";
import { validateUser } from "@/features/auth/validators";

const initialValues: CreateUserFormValues = {
  employeeId: "",
  username: "",
  fullName: "",
  email: "",
  password: "",
  roleId: AUTH_ROLE_IDS.operator,
  departmentId: DEFAULT_DEPARTMENT_ID,
  plantId: DEFAULT_PLANT_ID,
  areaId: DEFAULT_AREA_ID,
  shiftId: DEFAULT_SHIFT_ID,
  status: "active",
};

export function UserNewPage() {
  const router = useRouter();
  const { user, isLoading } = useUser();
  const reference = useMemo(() => userService.getReferenceData(), []);
  const [values, setValues] = useState<CreateUserFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof CreateUserFormValues, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.userCreate}>
      {isLoading || !user ? (
        <LoadingState label="Loading form…" />
      ) : (
        <AppShell
          title="Create User"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto max-w-4xl">
            <UserForm
              values={values}
              errors={errors}
              departments={reference.departments.map((item) => ({
                id: item.id,
                name: item.name,
              }))}
              plants={reference.plants.map((item) => ({ id: item.id, name: item.name }))}
              areas={reference.areas.map((item) => ({ id: item.id, name: item.name }))}
              shifts={reference.shifts.map((item) => ({ id: item.id, name: item.name }))}
              isSubmitting={isSubmitting}
              submitLabel="Create User"
              onChange={(field, value) => setValues((current) => ({ ...current, [field]: value }))}
              onSubmit={() => {
                const validation = validateUser(values);
                if (!validation.success) {
                  setErrors(validation.errors as Partial<Record<keyof CreateUserFormValues, string>>);
                  return;
                }

                setIsSubmitting(true);
                try {
                  const created = userService.createUser(values, user.id);
                  router.push(AUTH_ROUTES.userDetail(created.id));
                } catch (error) {
                  setErrors({
                    form: error instanceof Error ? error.message : "Unable to create user.",
                  } as Partial<Record<keyof CreateUserFormValues, string>>);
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
