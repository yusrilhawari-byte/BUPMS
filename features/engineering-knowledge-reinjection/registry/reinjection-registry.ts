import type { ReinjectionTemplate } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { SEED_REINJECTION_TEMPLATES } from "@/features/engineering-knowledge-reinjection/registry/seed-reinjection";

/**
 * Central reinjection registry — maps engineering categories to reinjection templates.
 */
export class ReinjectionRegistry {
  private readonly templates = new Map<string, ReinjectionTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: ReinjectionTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): ReinjectionTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): ReinjectionTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): ReinjectionTemplate[] {
    return Array.from(this.templates.values());
  }

  findByCategory(category: ReinjectionTemplate["category"]): ReinjectionTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  findByEngineeringCategory(category: string): ReinjectionTemplate[] {
    return this.list().filter((t) => t.engineeringCategory === category);
  }

  findByTargetLayer(layer: ReinjectionTemplate["targetLayer"]): ReinjectionTemplate[] {
    return this.list().filter((t) => t.targetLayer === layer);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_REINJECTION_TEMPLATES) {
      this.register(template);
    }
  }
}

export const reinjectionRegistry = new ReinjectionRegistry();
