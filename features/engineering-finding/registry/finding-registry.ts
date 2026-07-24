import type { FindingTemplate } from "@/features/engineering-finding/types/finding.types";
import { SEED_FINDING_TEMPLATES } from "@/features/engineering-finding/registry/seed-findings";

/**
 * Central finding registry — maps rule codes to finding templates.
 */
export class FindingRegistry {
  private readonly templates = new Map<string, FindingTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: FindingTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): FindingTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): FindingTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): FindingTemplate[] {
    return Array.from(this.templates.values());
  }

  listByCategory(category: FindingTemplate["category"]): FindingTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  findByRuleCode(ruleCode: string): FindingTemplate[] {
    return this.list().filter((t) => t.ruleCodes.includes(ruleCode));
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_FINDING_TEMPLATES) {
      this.register(template);
    }
  }
}

export const findingRegistry = new FindingRegistry();
