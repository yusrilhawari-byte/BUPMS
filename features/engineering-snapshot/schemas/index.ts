import { z } from "zod";

export const createSnapshotSchema = z.object({
  missionId: z.string().min(1),
  routeId: z.string().nullable().optional(),
  checkpointId: z.string().nullable().optional(),
  equipmentId: z.string().min(1),
  shift: z.enum(["morning", "afternoon", "night", "custom"]),
  operatorId: z.string().min(1),
  operatorName: z.string().min(1),
  plantId: z.string().optional(),
  areaId: z.string().optional(),
  metadata: z.record(z.string(), z.string()).optional(),
});

export const completeSnapshotSchema = z.object({
  missionId: z.string().min(1),
  checkpointId: z.string().min(1),
  autoCommit: z.boolean().optional(),
});
