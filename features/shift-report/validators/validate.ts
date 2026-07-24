import { z } from "zod";

export const shiftReportBuildSchema = z.object({
  routeId: z.string().min(1),
});
