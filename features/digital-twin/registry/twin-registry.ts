import type { TwinTemplate } from "@/features/digital-twin/types/twin.types";
import { SEED_TWIN_TEMPLATES } from "@/features/digital-twin/registry/seed-twin";

/**
 * Central digital twin registry — maps categories to twin templates.
 */
export class TwinRegistry {
  private readonly templates = new Map<string, TwinTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: TwinTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): TwinTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): TwinTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): TwinTemplate[] {
    return Array.from(this.templates.values());
  }

  findByCategory(category: TwinTemplate["category"]): TwinTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  findByEquipmentType(equipmentType: NonNullable<TwinTemplate["equipmentType"]>): TwinTemplate[] {
    return this.list().filter((t) => t.equipmentType === equipmentType);
  }

  findBySystemArea(systemArea: string): TwinTemplate[] {
    return this.list().filter((t) => t.systemArea === systemArea);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_TWIN_TEMPLATES) {
      this.register(template);
    }
  }
}

export const twinRegistry = new TwinRegistry();
