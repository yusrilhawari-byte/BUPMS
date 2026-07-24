import type { Identifier } from "@/lib/core/types/common";

export type JobStatus = "registered" | "running" | "completed" | "failed";

export type ScheduledJob = {
  id: Identifier;
  name: string;
  intervalMs: number;
  handler: () => void;
  enabled: boolean;
  lastRunAt?: string;
  status: JobStatus;
};

export interface JobScheduler {
  register(job: Omit<ScheduledJob, "status" | "lastRunAt">): void;
  unregister(jobId: Identifier): void;
  list(): ScheduledJob[];
  runNow(jobId: Identifier): boolean;
  enable(jobId: Identifier): void;
  disable(jobId: Identifier): void;
}
