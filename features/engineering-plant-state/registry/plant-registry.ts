import type { PlantTemplate } from "@/features/engineering-plant-state/types/plant-state.types";
import { SEED_PLANT_TEMPLATES } from "@/features/engineering-plant-state/registry/seed-plant";

/**
 * Central plant state registry — maps categories to plant templates.
 */
export class PlantRegistry {
  private readonly templates = new Map<string, PlantTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: PlantTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): PlantTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): PlantTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): PlantTemplate[] {
    return Array.from(this.templates.values());
  }

  findByCategory(category: PlantTemplate["category"]): PlantTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  findByComponentType(componentType: string): PlantTemplate | null {
    return this.list().find((t) => t.componentType === componentType) ?? null;
  }

  findByEngineeringCategory(category: string): PlantTemplate[] {
    return this.list().filter((t) => t.engineeringCategory === category);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_PLANT_TEMPLATES) {
      this.register(template);
    }
  }
}

export const plantRegistry = new PlantRegistry();
