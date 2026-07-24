import type { KnowledgeTemplate } from "@/features/engineering-knowledge/types/knowledge.types";
import { SEED_KNOWLEDGE_TEMPLATES } from "@/features/engineering-knowledge/registry/seed-knowledge";

/**
 * Central knowledge registry — maps recommendation codes to knowledge templates.
 */
export class KnowledgeRegistry {
  private readonly templates = new Map<string, KnowledgeTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: KnowledgeTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): KnowledgeTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): KnowledgeTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): KnowledgeTemplate[] {
    return Array.from(this.templates.values());
  }

  findByRecommendationCode(recommendationCode: string): KnowledgeTemplate[] {
    return this.list().filter((t) => t.recommendationCodes.includes(recommendationCode));
  }

  listByCategory(category: KnowledgeTemplate["category"]): KnowledgeTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_KNOWLEDGE_TEMPLATES) {
      this.register(template);
    }
  }
}

export const knowledgeRegistry = new KnowledgeRegistry();
