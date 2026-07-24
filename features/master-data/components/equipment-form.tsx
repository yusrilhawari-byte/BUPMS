"use client";

import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { Label } from "@/components/ui/label";
import { CAPACITY_UNITS, EQUIPMENT_STATUS_LABELS } from "@/features/master-data/constants";
import type { EquipmentRecord, EquipmentStatus } from "@/features/master-data/types";

type ReferenceOption = { id: string; name: string };

export type EquipmentFormValues = {
  plantId: string;
  areaId: string;
  departmentId: string;
  utilityId: string;
  systemId: string;
  categoryId: string;
  typeId: string;
  tagNumber: string;
  name: string;
  description: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
  commissioningDate: string;
  capacity: number;
  unit: string;
  location: string;
  equipmentStatus: EquipmentStatus;
  buildingId?: string | null;
};

type EquipmentFormProps = {
  values: EquipmentFormValues;
  errors?: Partial<Record<keyof EquipmentFormValues, string>>;
  plants: ReferenceOption[];
  areas: ReferenceOption[];
  departments: ReferenceOption[];
  utilities: ReferenceOption[];
  systems: ReferenceOption[];
  categories: ReferenceOption[];
  types: ReferenceOption[];
  isSubmitting?: boolean;
  submitLabel?: string;
  onChange: <K extends keyof EquipmentFormValues>(
    field: K,
    value: EquipmentFormValues[K]
  ) => void;
  onSubmit: () => void;
};

export function EquipmentForm({
  values,
  errors = {},
  plants,
  areas,
  departments,
  utilities,
  systems,
  categories,
  types,
  isSubmitting = false,
  submitLabel = "Save Equipment",
  onChange,
  onSubmit,
}: EquipmentFormProps) {
  return (
    <form
      className="grid gap-4 rounded-xl border border-border/60 bg-white p-6"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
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
          id="departmentId"
          label="Department"
          value={values.departmentId}
          options={departments}
          onChange={(value) => onChange("departmentId", value)}
          error={errors.departmentId}
        />
        <SelectField
          id="utilityId"
          label="Utility"
          value={values.utilityId}
          options={utilities}
          onChange={(value) => onChange("utilityId", value)}
          error={errors.utilityId}
        />
        <SelectField
          id="systemId"
          label="System"
          value={values.systemId}
          options={systems}
          onChange={(value) => onChange("systemId", value)}
          error={errors.systemId}
        />
        <SelectField
          id="categoryId"
          label="Category"
          value={values.categoryId}
          options={categories}
          onChange={(value) => onChange("categoryId", value)}
          error={errors.categoryId}
        />
        <SelectField
          id="typeId"
          label="Equipment Type"
          value={values.typeId}
          options={types}
          onChange={(value) => onChange("typeId", value)}
          error={errors.typeId}
        />
        <InputField
          id="tagNumber"
          label="Tag Number"
          value={values.tagNumber}
          onChange={(value) => onChange("tagNumber", value.toUpperCase())}
          error={errors.tagNumber}
          required
        />
        <InputField
          id="name"
          label="Name"
          value={values.name}
          onChange={(value) => onChange("name", value)}
          error={errors.name}
          required
        />
        <InputField
          id="manufacturer"
          label="Manufacturer"
          value={values.manufacturer}
          onChange={(value) => onChange("manufacturer", value)}
          error={errors.manufacturer}
        />
        <InputField
          id="model"
          label="Model"
          value={values.model}
          onChange={(value) => onChange("model", value)}
          error={errors.model}
        />
        <InputField
          id="serialNumber"
          label="Serial Number"
          value={values.serialNumber}
          onChange={(value) => onChange("serialNumber", value)}
          error={errors.serialNumber}
        />
        <InputField
          id="commissioningDate"
          label="Commissioning Date"
          type="date"
          value={values.commissioningDate}
          onChange={(value) => onChange("commissioningDate", value)}
          error={errors.commissioningDate}
          required
        />
        <InputField
          id="capacity"
          label="Capacity"
          type="number"
          value={String(values.capacity || "")}
          onChange={(value) => onChange("capacity", Number(value) || 0)}
          error={errors.capacity}
          required
        />
        <SelectField
          id="unit"
          label="Unit"
          value={values.unit}
          options={CAPACITY_UNITS.map((unit) => ({ id: unit, name: unit }))}
          onChange={(value) => onChange("unit", value)}
          error={errors.unit}
        />
        <InputField
          id="location"
          label="Location"
          value={values.location}
          onChange={(value) => onChange("location", value)}
          error={errors.location}
        />
        <SelectField
          id="equipmentStatus"
          label="Operational Status"
          value={values.equipmentStatus}
          options={Object.entries(EQUIPMENT_STATUS_LABELS).map(([id, name]) => ({ id, name }))}
          onChange={(value) => onChange("equipmentStatus", value as EquipmentStatus)}
          error={errors.equipmentStatus}
        />
      </div>

      <InputField
        id="description"
        label="Description"
        value={values.description}
        onChange={(value) => onChange("description", value)}
        error={errors.description}
      />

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
