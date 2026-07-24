import type { WorkOrderTemplate } from "@/features/engineering-work-order/types/work-order.types";
import { SEED_WORK_ORDER_TEMPLATES } from "@/features/engineering-work-order/registry/seed-work-orders";

/**
 * Central work order registry — maps decision codes to work order templates.
 */
export class WorkOrderRegistry {
  private readonly templates = new Map<string, WorkOrderTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: WorkOrderTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): WorkOrderTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): WorkOrderTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): WorkOrderTemplate[] {
    return Array.from(this.templates.values());
  }

  findByDecisionCode(decisionCode: string): WorkOrderTemplate[] {
    return this.list().filter((t) => t.decisionCodes.includes(decisionCode));
  }

  listByCategory(category: WorkOrderTemplate["category"]): WorkOrderTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_WORK_ORDER_TEMPLATES) {
      this.register(template);
    }
  }
}

export const workOrderRegistry = new WorkOrderRegistry();
