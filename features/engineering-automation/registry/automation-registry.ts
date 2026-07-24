import type { AutomationTemplate } from "@/features/engineering-automation/types/automation.types";
import { SEED_AUTOMATION_TEMPLATES } from "@/features/engineering-automation/registry/seed-automation";

/**
 * Central automation registry — maps work order codes to automation templates.
 */
export class AutomationRegistry {
  private readonly templates = new Map<string, AutomationTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: AutomationTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): AutomationTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): AutomationTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): AutomationTemplate[] {
    return Array.from(this.templates.values());
  }

  findByWorkOrderCode(workOrderCode: string): AutomationTemplate[] {
    return this.list().filter((t) => t.workOrderCodes.includes(workOrderCode));
  }

  listByScheduleWindow(
    window: AutomationTemplate["scheduleWindow"]
  ): AutomationTemplate[] {
    return this.list().filter((t) => t.scheduleWindow === window);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_AUTOMATION_TEMPLATES) {
      this.register(template);
    }
  }
}

export const automationRegistry = new AutomationRegistry();
