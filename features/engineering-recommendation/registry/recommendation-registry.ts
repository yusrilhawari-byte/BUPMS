import type { RecommendationTemplate } from "@/features/engineering-recommendation/types/recommendation.types";
import { SEED_RECOMMENDATION_TEMPLATES } from "@/features/engineering-recommendation/registry/seed-recommendations";

/**
 * Central recommendation registry — maps finding codes to recommendation templates.
 */
export class RecommendationRegistry {
  private readonly templates = new Map<string, RecommendationTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: RecommendationTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): RecommendationTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): RecommendationTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): RecommendationTemplate[] {
    return Array.from(this.templates.values());
  }

  findByFindingCode(findingCode: string): RecommendationTemplate[] {
    return this.list().filter((t) => t.findingCodes.includes(findingCode));
  }

  listByCategory(category: RecommendationTemplate["category"]): RecommendationTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_RECOMMENDATION_TEMPLATES) {
      this.register(template);
    }
  }
}

export const recommendationRegistry = new RecommendationRegistry();
