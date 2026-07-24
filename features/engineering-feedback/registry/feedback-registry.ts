import type { FeedbackTemplate } from "@/features/engineering-feedback/types/feedback.types";
import { SEED_FEEDBACK_TEMPLATES } from "@/features/engineering-feedback/registry/seed-feedback";

/**
 * Central feedback registry — maps verification categories to feedback templates.
 */
export class FeedbackRegistry {
  private readonly templates = new Map<string, FeedbackTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: FeedbackTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): FeedbackTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): FeedbackTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): FeedbackTemplate[] {
    return Array.from(this.templates.values());
  }

  findByCategory(category: FeedbackTemplate["category"]): FeedbackTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  findByVerificationCategory(
    verificationCategory: FeedbackTemplate["verificationCategories"][0]
  ): FeedbackTemplate[] {
    return this.list().filter((t) =>
      t.verificationCategories.includes(verificationCategory)
    );
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_FEEDBACK_TEMPLATES) {
      this.register(template);
    }
  }
}

export const feedbackRegistry = new FeedbackRegistry();
