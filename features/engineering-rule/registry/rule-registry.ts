import type {
  EngineeringRule,
  RuleCategory,
} from "@/features/engineering-rule/types/rule.types";
import { SEED_RULES } from "@/features/engineering-rule/definitions/seed-rules";

/**
 * Central rule registry — all rules registered here.
 * Evaluator reads from registry; no hardcoded rules in evaluator.
 */
export class RuleRegistry {
  private readonly rules = new Map<string, EngineeringRule>();

  constructor() {
    this.seedDefaults();
  }

  register(rule: EngineeringRule): void {
    this.rules.set(rule.id, rule);
  }

  unregister(ruleId: string): void {
    this.rules.delete(ruleId);
  }

  get(ruleId: string): EngineeringRule | null {
    return this.rules.get(ruleId) ?? null;
  }

  getByCode(code: string): EngineeringRule | null {
    return this.list().find((rule) => rule.code === code) ?? null;
  }

  has(ruleId: string): boolean {
    return this.rules.has(ruleId);
  }

  list(): EngineeringRule[] {
    return Array.from(this.rules.values());
  }

  listEnabled(): EngineeringRule[] {
    return this.list().filter((rule) => rule.enabled);
  }

  listByCategory(category: RuleCategory): EngineeringRule[] {
    return this.list().filter((rule) => rule.category === category);
  }

  listCodes(): string[] {
    return this.list().map((rule) => rule.code);
  }

  count(): number {
    return this.rules.size;
  }

  enable(ruleId: string): void {
    const rule = this.rules.get(ruleId);
    if (rule) this.rules.set(ruleId, { ...rule, enabled: true });
  }

  disable(ruleId: string): void {
    const rule = this.rules.get(ruleId);
    if (rule) this.rules.set(ruleId, { ...rule, enabled: false });
  }

  private seedDefaults(): void {
    for (const rule of SEED_RULES) {
      this.register(rule);
    }
  }
}

export const ruleRegistry = new RuleRegistry();
