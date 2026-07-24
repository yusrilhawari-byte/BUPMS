import { ok, type Result } from "@/lib/core/application/result";
import type {
  JobScheduler,
  ScheduledJob,
} from "@/features/platform-runtime/background-jobs/types/job.types";

/**
 * Lightweight in-memory job scheduler abstraction.
 * Cron execution is deferred — jobs can be registered and run manually.
 */
export class MemoryJobScheduler implements JobScheduler {
  private readonly jobs = new Map<string, ScheduledJob>();

  register(job: Omit<ScheduledJob, "status" | "lastRunAt">): void {
    this.jobs.set(job.id, {
      ...job,
      status: "registered",
    });
  }

  unregister(jobId: string): void {
    this.jobs.delete(jobId);
  }

  list(): ScheduledJob[] {
    return Array.from(this.jobs.values());
  }

  runNow(jobId: string): boolean {
    const job = this.jobs.get(jobId);
    if (!job || !job.enabled) return false;

    job.status = "running";

    try {
      job.handler();
      job.status = "completed";
      job.lastRunAt = new Date().toISOString();
      return true;
    } catch {
      job.status = "failed";
      return false;
    }
  }

  enable(jobId: string): void {
    const job = this.jobs.get(jobId);
    if (job) job.enabled = true;
  }

  disable(jobId: string): void {
    const job = this.jobs.get(jobId);
    if (job) job.enabled = false;
  }

  runAllEnabled(): Result<number> {
    let executed = 0;

    for (const job of this.jobs.values()) {
      if (job.enabled && this.runNow(job.id)) {
        executed += 1;
      }
    }

    return ok(executed, `${executed} job(s) executed.`);
  }
}

export const memoryJobScheduler = new MemoryJobScheduler();
