import { z } from "zod";

export const createExecutionSchema = z.object({
  snapshotId: z.string().min(1),
  autoExecute: z.boolean().optional(),
});

export const executionIdSchema = z.object({
  executionId: z.string().min(1),
});
