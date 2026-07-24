import { z } from "zod";

export const inspectionValueSchema = z.object({
  missionId: z.string().min(1),
  itemId: z.string().min(1),
  value: z.union([z.string(), z.number(), z.boolean(), z.null()]),
  userId: z.string().min(1),
  userName: z.string().min(1),
});

export const skipItemSchema = z.object({
  missionId: z.string().min(1),
  itemId: z.string().min(1),
  reason: z.string().min(1, "Skip reason is required.").max(200),
  userId: z.string().min(1),
  userName: z.string().min(1),
});

export const generateMissionSchema = z.object({
  equipmentId: z.string().min(1, "Equipment is required."),
  userId: z.string().min(1),
  userName: z.string().min(1),
  shift: z.enum(["morning", "afternoon", "night", "custom"]).optional(),
  plantId: z.string().optional(),
  areaId: z.string().optional(),
});

export type InspectionValueSchemaInput = z.infer<typeof inspectionValueSchema>;
export type SkipItemSchemaInput = z.infer<typeof skipItemSchema>;
export type GenerateMissionSchemaInput = z.infer<typeof generateMissionSchema>;
