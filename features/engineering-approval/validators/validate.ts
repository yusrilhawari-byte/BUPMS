import { z } from "zod";

export const rejectInputSchema = z.object({
  approvalId: z.string().min(1),
  reviewerId: z.string().min(1),
  reviewerName: z.string().min(1),
  reviewRole: z.string().min(1),
  reason: z.string().min(1),
  category: z.enum([
    "incomplete-data",
    "safety-concern",
    "quality-issue",
    "missing-observations",
    "pipeline-failure",
    "other",
  ]),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
  comment: z.string().min(1),
  revisionInstructions: z.string().min(1),
});

export const approveInputSchema = z.object({
  approvalId: z.string().min(1),
  reviewerId: z.string().min(1),
  reviewerName: z.string().min(1),
  reviewRole: z.string().min(1),
  notes: z.string().optional(),
});
