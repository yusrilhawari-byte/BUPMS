import type { AdaptiveTemplate } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { SEED_ADAPTIVE_TEMPLATES } from "@/features/engineering-adaptive-intelligence/registry/seed-adaptive";

/**
 * Central adaptive intelligence registry — maps categories to adaptive templates.
 */
export class AdaptiveRegistry {
  private readonly templates = new Map<string, AdaptiveTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: AdaptiveTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): AdaptiveTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): AdaptiveTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): AdaptiveTemplate[] {
    return Array.from(this.templates.values());
  }

  findByCategory(category: AdaptiveTemplate["category"]): AdaptiveTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  findByEngineeringCategory(category: string): AdaptiveTemplate[] {
    return this.list().filter((t) => t.engineeringCategory === category);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_ADAPTIVE_TEMPLATES) {
      this.register(template);
    }
  }
}

export const adaptiveRegistry = new AdaptiveRegistry();
