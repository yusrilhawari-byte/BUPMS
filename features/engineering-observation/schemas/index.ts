import { z } from "zod";

export const observationEvidenceSchema = z.object({
  type: z.enum(["photo", "comment", "manual-reading", "laboratory-result"]),
  photoUrl: z.string().nullable().optional(),
  comment: z.string().nullable().optional(),
  manualReading: z.string().nullable().optional(),
  laboratoryResult: z.string().nullable().optional(),
  attachedAt: z.string(),
});

export const createObservationSchema = z.object({
  missionId: z.string().min(1),
  checkpointId: z.string().nullable().optional(),
  routeId: z.string().nullable().optional(),
  equipmentId: z.string().min(1),
  variableId: z.string().min(1),
  variableCode: z.string().min(1),
  variableName: z.string().min(1),
  observedValue: z.union([z.string(), z.number(), z.boolean(), z.null()]),
  unit: z.string(),
  dataType: z.string(),
  category: z.string().optional(),
  observationClassification: z
    .enum(["NUMERIC_READING", "VISUAL_CONDITION", "STATUS", "ABNORMAL_EVENT"])
    .optional(),
  observedBy: z.string().min(1),
  observedByName: z.string().min(1),
  shift: z.enum(["morning", "afternoon", "night", "custom"]),
  collectionMethod: z.string(),
  samplingStrategy: z.string(),
  evidenceRequired: z.boolean(),
  editable: z.boolean(),
  required: z.boolean(),
  target: z.number().nullable(),
  warningLow: z.number().nullable(),
  warningHigh: z.number().nullable(),
  alarmLow: z.number().nullable(),
  alarmHigh: z.number().nullable(),
  evidence: z.array(observationEvidenceSchema).optional(),
  comment: z.string().nullable().optional(),
  metadata: z.record(z.string(), z.string()).optional(),
});

export const updateObservationSchema = z.object({
  id: z.string().min(1),
  observedValue: z.union([z.string(), z.number(), z.boolean(), z.null()]).optional(),
  comment: z.string().nullable().optional(),
  evidence: z.array(observationEvidenceSchema).optional(),
  metadata: z.record(z.string(), z.string()).optional(),
});

export const rejectObservationSchema = z.object({
  id: z.string().min(1),
  reason: z.string().min(1, "Rejection reason is required.").max(500),
  rejectedBy: z.string().min(1),
});

export type CreateObservationSchemaInput = z.infer<typeof createObservationSchema>;
export type UpdateObservationSchemaInput = z.infer<typeof updateObservationSchema>;
