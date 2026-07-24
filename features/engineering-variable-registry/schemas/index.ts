import { z } from "zod";

import { SUPPORTED_UNITS, VARIABLE_CATEGORIES } from "@/features/engineering-variable-registry/constants";

const limitsSchema = z
  .object({
    target: z.number().nullable(),
    minimum: z.number().nullable(),
    maximum: z.number().nullable(),
    warningLow: z.number().nullable(),
    warningHigh: z.number().nullable(),
    alarmLow: z.number().nullable(),
    alarmHigh: z.number().nullable(),
  })
  .refine(
    (limits) => {
      if (limits.minimum !== null && limits.maximum !== null && limits.minimum > limits.maximum) {
        return false;
      }
      if (
        limits.alarmLow !== null &&
        limits.alarmHigh !== null &&
        limits.alarmLow > limits.alarmHigh
      ) {
        return false;
      }
      return true;
    },
    { message: "Invalid alarm or range limits." }
  );

const dependenciesSchema = z.object({
  calculation: z.array(z.string()).default([]),
  performance: z.array(z.string()).default([]),
  rule: z.array(z.string()).default([]),
  finding: z.array(z.string()).default([]),
  recommendation: z.array(z.string()).default([]),
  prediction: z.array(z.string()).default([]),
  decision: z.array(z.string()).default([]),
  dashboard: z.array(z.string()).default([]),
  digitalTwin: z.array(z.string()).default([]),
  report: z.array(z.string()).default([]),
});

export const engineeringVariableCollectionStrategySchema = z.object({
  collectionMethod: z.enum([
    "plc",
    "scada",
    "iot",
    "manual",
    "laboratory",
    "calculated",
    "imported",
    "estimated",
  ]),
  collectionFrequency: z.enum([
    "continuous",
    "every-2-hours",
    "every-4-hours",
    "every-shift",
    "daily",
    "weekly",
    "monthly",
    "on-demand",
  ]),
  samplingStrategy: z.enum([
    "routine-inspection",
    "operator-patrol",
    "laboratory-analysis",
    "automatic-collection",
    "calculated",
  ]),
  dueLogic: z.enum([
    "specific-hours",
    "shift-start",
    "shift-end",
    "continuous",
    "custom-schedule",
  ]),
  editable: z.boolean(),
  required: z.boolean(),
  displayOrder: z.number().int().min(0),
  estimatedCollectionMinutes: z.number().int().min(0),
  estimatedSamplingMinutes: z.number().int().min(0),
  responsibleRole: z.enum([
    "operator",
    "supervisor",
    "engineer",
    "laboratory",
    "automation",
  ]),
  shifts: z.array(z.enum(["morning", "afternoon", "night", "custom"])).min(1),
  customScheduleHours: z.array(z.number().int().min(0).max(23)),
});

export const engineeringVariableSchema = z.object({
  code: z
    .string()
    .min(2, "Code is required.")
    .max(64)
    .regex(/^[A-Z0-9_.-]+$/, "Code must be uppercase alphanumeric."),
  name: z.string().min(1, "Name is required.").max(120),
  description: z.string().max(500).default(""),
  plantId: z.string().min(1, "Plant is required."),
  equipmentId: z.string().min(1, "Equipment is required."),
  equipmentTypeId: z.string().min(1, "Equipment type is required."),
  category: z.enum(VARIABLE_CATEGORIES as [string, ...string[]]),
  subCategory: z.string().max(64).default(""),
  discipline: z.enum([
    "operations",
    "mechanical",
    "electrical",
    "instrumentation",
    "combustion",
    "water-treatment",
    "performance",
    "environmental",
    "safety",
  ]),
  unit: z.enum(SUPPORTED_UNITS as unknown as [string, ...string[]]),
  dataType: z.enum([
    "number",
    "integer",
    "boolean",
    "text",
    "enum",
    "percentage",
    "calculated",
  ]),
  source: z.enum(["manual", "plc", "scada", "iot", "api", "formula"]),
  formula: z.string().nullable().optional(),
  dependencies: dependenciesSchema.default({
    calculation: [],
    performance: [],
    rule: [],
    finding: [],
    recommendation: [],
    prediction: [],
    decision: [],
    dashboard: [],
    digitalTwin: [],
    report: [],
  }),
  limits: limitsSchema,
  displayPrecision: z.number().int().min(0).max(6).default(2),
  samplingIntervalSeconds: z.number().int().positive().default(60),
  editable: z.boolean().default(true),
  visible: z.boolean().default(true),
  required: z.boolean().default(false),
  active: z.boolean().default(true),
  rolePermissions: z.array(z.string()).default([]),
  metadata: z.record(z.string(), z.string()).default({}),
  collectionStrategy: engineeringVariableCollectionStrategySchema.optional(),
});

export type EngineeringVariableSchemaInput = z.infer<typeof engineeringVariableSchema>;
