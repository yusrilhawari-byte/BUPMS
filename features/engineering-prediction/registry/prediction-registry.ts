import type { PredictionTemplate } from "@/features/engineering-prediction/types/prediction.types";
import { SEED_PREDICTION_TEMPLATES } from "@/features/engineering-prediction/registry/seed-predictions";

/**
 * Central prediction registry — maps knowledge codes to prediction templates.
 */
export class PredictionRegistry {
  private readonly templates = new Map<string, PredictionTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: PredictionTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): PredictionTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): PredictionTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): PredictionTemplate[] {
    return Array.from(this.templates.values());
  }

  findByKnowledgeCode(knowledgeCode: string): PredictionTemplate[] {
    return this.list().filter((t) => t.knowledgeCodes.includes(knowledgeCode));
  }

  listByCategory(category: PredictionTemplate["category"]): PredictionTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_PREDICTION_TEMPLATES) {
      this.register(template);
    }
  }
}

export const predictionRegistry = new PredictionRegistry();
