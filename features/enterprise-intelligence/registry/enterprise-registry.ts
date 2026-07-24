import type { EnterpriseTemplate } from "@/features/enterprise-intelligence/types/enterprise.types";
import { SEED_ENTERPRISE_TEMPLATES } from "@/features/enterprise-intelligence/registry/seed-enterprise";

/**
 * Central enterprise intelligence registry — maps categories to enterprise templates.
 */
export class EnterpriseRegistry {
  private readonly templates = new Map<string, EnterpriseTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: EnterpriseTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): EnterpriseTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): EnterpriseTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): EnterpriseTemplate[] {
    return Array.from(this.templates.values());
  }

  findByCategory(category: EnterpriseTemplate["category"]): EnterpriseTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  findBySubType(subType: string): EnterpriseTemplate[] {
    return this.list().filter((t) => t.subType === subType);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_ENTERPRISE_TEMPLATES) {
      this.register(template);
    }
  }
}

export const enterpriseRegistry = new EnterpriseRegistry();
