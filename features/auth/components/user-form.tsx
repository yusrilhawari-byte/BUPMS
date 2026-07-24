"use client";

import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { Label } from "@/components/ui/label";
import { allAuthRoles } from "@/features/auth/utils/permissions";
import type { CreateUserFormValues } from "@/features/auth/types";

type ReferenceOption = { id: string; name: string };

type UserFormProps = {
  values: CreateUserFormValues;
  errors?: Partial<Record<keyof CreateUserFormValues, string>>;
  departments: ReferenceOption[];
  plants: ReferenceOption[];
  areas: ReferenceOption[];
  shifts: ReferenceOption[];
  isSubmitting?: boolean;
  submitLabel?: string;
  onChange: <K extends keyof CreateUserFormValues>(
    field: K,
    value: CreateUserFormValues[K]
  ) => void;
  onSubmit: () => void;
};

export function UserForm({
  values,
  errors = {},
  departments,
  plants,
  areas,
  shifts,
  isSubmitting = false,
  submitLabel = "Save User",
  onChange,
  onSubmit,
}: UserFormProps) {
  return (
    <form
      className="grid gap-4 rounded-xl border border-border/60 bg-white p-6"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <InputField
          id="employeeId"
          label="Employee ID"
          value={values.employeeId}
          onChange={(value) => onChange("employeeId", value)}
          error={errors.employeeId}
          required
        />
        <InputField
          id="username"
          label="Username"
          value={values.username}
          onChange={(value) => onChange("username", value)}
          error={errors.username}
          required
        />
        <InputField
          id="fullName"
          label="Full Name"
          value={values.fullName}
          onChange={(value) => onChange("fullName", value)}
          error={errors.fullName}
          required
        />
        <InputField
          id="email"
          label="Email"
          type="email"
          value={values.email}
          onChange={(value) => onChange("email", value)}
          error={errors.email}
          required
        />
        <InputField
          id="password"
          label="Password"
          type="password"
          value={values.password}
          onChange={(value) => onChange("password", value)}
          error={errors.password}
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          id="roleId"
          label="Role"
          value={values.roleId}
          options={allAuthRoles().map((role) => ({ id: role.id, name: role.name }))}
          onChange={(value) => onChange("roleId", value as CreateUserFormValues["roleId"])}
          error={errors.roleId}
        />
        <SelectField
          id="status"
          label="Status"
          value={values.status}
          options={[
            { id: "active", name: "Active" },
            { id: "inactive", name: "Inactive" },
            { id: "deactivated", name: "Deactivated" },
          ]}
          onChange={(value) => onChange("status", value as CreateUserFormValues["status"])}
          error={errors.status}
        />
        <SelectField
          id="departmentId"
          label="Department"
          value={values.departmentId}
          options={departments}
          onChange={(value) => onChange("departmentId", value)}
          error={errors.departmentId}
        />
        <SelectField
          id="plantId"
          label="Plant"
          value={values.plantId}
          options={plants}
          onChange={(value) => onChange("plantId", value)}
          error={errors.plantId}
        />
        <SelectField
          id="areaId"
          label="Area"
          value={values.areaId}
          options={areas}
          onChange={(value) => onChange("areaId", value)}
          error={errors.areaId}
        />
        <SelectField
          id="shiftId"
          label="Shift"
          value={values.shiftId}
          options={shifts}
          onChange={(value) => onChange("shiftId", value)}
          error={errors.shiftId}
        />
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}

function SelectField({
  id,
  label,
  value,
  options,
  onChange,
  error,
}: {
  id: string;
  label: string;
  value: string;
  options: ReferenceOption[];
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
      >
        <option value="">Select…</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
