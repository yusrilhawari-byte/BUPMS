import type { RuntimeTemplate } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { SEED_RUNTIME_TEMPLATES } from "@/features/engineering-execution-runtime/registry/seed-runtime";

/**
 * Central runtime registry — maps automation codes to runtime templates.
 */
export class RuntimeRegistry {
  private readonly templates = new Map<string, RuntimeTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: RuntimeTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): RuntimeTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): RuntimeTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): RuntimeTemplate[] {
    return Array.from(this.templates.values());
  }

  findByAutomationCode(automationCode: string): RuntimeTemplate | null {
    return this.list().find((t) => t.automationCodes.includes(automationCode)) ?? null;
  }

  listByQueueBucket(bucket: RuntimeTemplate["defaultQueueBucket"]): RuntimeTemplate[] {
    return this.list().filter((t) => t.defaultQueueBucket === bucket);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_RUNTIME_TEMPLATES) {
      this.register(template);
    }
  }
}

export const runtimeRegistry = new RuntimeRegistry();
