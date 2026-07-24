import { z } from "zod";

export const masterRecordSchema = z.object({
  code: z.string().min(1).max(32),
  name: z.string().min(1).max(120),
  description: z.string().max(500).default(""),
});

export const plantSchema = masterRecordSchema.extend({
  companyId: z.string().min(1, "Company is required."),
  location: z.string().max(120).default(""),
});

export const areaSchema = masterRecordSchema.extend({
  plantId: z.string().min(1, "Plant is required."),
});

export const utilitySchema = masterRecordSchema.extend({
  plantId: z.string().min(1, "Plant is required."),
  areaId: z.string().min(1, "Area is required."),
  departmentId: z.string().min(1, "Department is required."),
  utilityType: z.enum([
    "boiler-house",
    "steam-header",
    "water-treatment",
    "fuel-system",
    "electrical",
    "instrument-air",
  ]),
});

export const equipmentSchema = z.object({
  plantId: z.string().min(1, "Plant is required."),
  areaId: z.string().min(1, "Area is required."),
  departmentId: z.string().min(1, "Department is required."),
  utilityId: z.string().min(1, "Utility is required."),
  systemId: z.string().min(1, "System is required."),
  categoryId: z.string().min(1, "Equipment category is required."),
  typeId: z.string().min(1, "Equipment type is required."),
  tagNumber: z
    .string()
    .min(1, "Tag number is required.")
    .max(32)
    .regex(/^[A-Z0-9-]+$/, "Tag number must be uppercase alphanumeric with hyphens."),
  name: z.string().min(1).max(120),
  description: z.string().max(500).default(""),
  manufacturer: z.string().max(120).default(""),
  model: z.string().max(120).default(""),
  serialNumber: z.string().max(64).default(""),
  commissioningDate: z.string().min(1, "Commissioning date is required."),
  capacity: z.number().positive("Capacity must be greater than zero."),
  unit: z.string().min(1, "Unit is required.").max(16),
  location: z.string().max(120).default(""),
  equipmentStatus: z.enum([
    "operational",
    "standby",
    "maintenance",
    "out-of-service",
    "decommissioned",
  ]),
  buildingId: z.string().nullable().optional(),
});

export type PlantSchemaInput = z.infer<typeof plantSchema>;
export type AreaSchemaInput = z.infer<typeof areaSchema>;
export type UtilitySchemaInput = z.infer<typeof utilitySchema>;
export type EquipmentSchemaInput = z.infer<typeof equipmentSchema>;
