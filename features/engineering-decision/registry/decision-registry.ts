import type { DecisionTemplate } from "@/features/engineering-decision/types/decision.types";
import { SEED_DECISION_TEMPLATES } from "@/features/engineering-decision/registry/seed-decisions";

/**
 * Central decision registry — maps recommendation codes to decision strategies.
 */
export class DecisionRegistry {
  private readonly templates = new Map<string, DecisionTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: DecisionTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): DecisionTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): DecisionTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): DecisionTemplate[] {
    return Array.from(this.templates.values());
  }

  findByRecommendationCode(recommendationCode: string): DecisionTemplate[] {
    return this.list().filter((t) => t.recommendationCodes.includes(recommendationCode));
  }

  listByStrategy(strategy: DecisionTemplate["strategy"]): DecisionTemplate[] {
    return this.list().filter((t) => t.strategy === strategy);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_DECISION_TEMPLATES) {
      this.register(template);
    }
  }
}

export const decisionRegistry = new DecisionRegistry();
