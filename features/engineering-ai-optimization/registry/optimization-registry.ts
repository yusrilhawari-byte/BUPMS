import type { OptimizationTemplate } from "@/features/engineering-ai-optimization/types/optimization.types";
import { SEED_OPTIMIZATION_TEMPLATES } from "@/features/engineering-ai-optimization/registry/seed-optimization";

/**
 * Central optimization registry — maps categories to optimization templates.
 */
export class OptimizationRegistry {
  private readonly templates = new Map<string, OptimizationTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: OptimizationTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): OptimizationTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): OptimizationTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): OptimizationTemplate[] {
    return Array.from(this.templates.values());
  }

  findByCategory(category: OptimizationTemplate["category"]): OptimizationTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  findByEngineeringCategory(category: string): OptimizationTemplate[] {
    return this.list().filter((t) => t.engineeringCategory === category);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_OPTIMIZATION_TEMPLATES) {
      this.register(template);
    }
  }
}

export const optimizationRegistry = new OptimizationRegistry();
