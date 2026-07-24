import type { VerificationTemplate } from "@/features/engineering-verification/types/verification.types";
import { SEED_VERIFICATION_TEMPLATES } from "@/features/engineering-verification/registry/seed-verification";

/**
 * Central verification registry — maps alert categories to verification templates.
 */
export class VerificationRegistry {
  private readonly templates = new Map<string, VerificationTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: VerificationTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): VerificationTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): VerificationTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): VerificationTemplate[] {
    return Array.from(this.templates.values());
  }

  findByCategory(category: VerificationTemplate["category"]): VerificationTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  findByAlertCategory(
    alertCategory: VerificationTemplate["alertCategories"][0]
  ): VerificationTemplate[] {
    return this.list().filter((t) => t.alertCategories.includes(alertCategory));
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_VERIFICATION_TEMPLATES) {
      this.register(template);
    }
  }
}

export const verificationRegistry = new VerificationRegistry();
