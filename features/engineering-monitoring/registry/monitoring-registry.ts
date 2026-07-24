import type { QueueBucket } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import type { MonitoringTemplate } from "@/features/engineering-monitoring/types/monitoring.types";
import { SEED_MONITORING_TEMPLATES } from "@/features/engineering-monitoring/registry/seed-monitoring";

/**
 * Central monitoring registry — maps queue buckets to monitoring templates.
 */
export class MonitoringRegistry {
  private readonly templates = new Map<string, MonitoringTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: MonitoringTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): MonitoringTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): MonitoringTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): MonitoringTemplate[] {
    return Array.from(this.templates.values());
  }

  findByQueueBucket(bucket: QueueBucket): MonitoringTemplate | null {
    return this.list().find((t) => t.applicableQueueBuckets.includes(bucket)) ?? null;
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_MONITORING_TEMPLATES) {
      this.register(template);
    }
  }
}

export const monitoringRegistry = new MonitoringRegistry();
