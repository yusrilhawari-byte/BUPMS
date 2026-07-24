import type { FleetTemplate } from "@/features/fleet-intelligence/types/fleet.types";
import { SEED_FLEET_TEMPLATES } from "@/features/fleet-intelligence/registry/seed-fleet";

/**
 * Central fleet intelligence registry — maps categories to fleet templates.
 */
export class FleetRegistry {
  private readonly templates = new Map<string, FleetTemplate>();

  constructor() {
    this.seedDefaults();
  }

  register(template: FleetTemplate): void {
    this.templates.set(template.id, template);
  }

  get(templateId: string): FleetTemplate | null {
    return this.templates.get(templateId) ?? null;
  }

  getByCode(code: string): FleetTemplate | null {
    return this.list().find((t) => t.code === code) ?? null;
  }

  list(): FleetTemplate[] {
    return Array.from(this.templates.values());
  }

  findByCategory(category: FleetTemplate["category"]): FleetTemplate[] {
    return this.list().filter((t) => t.category === category);
  }

  findByMetricType(metricType: string): FleetTemplate[] {
    return this.list().filter((t) => t.metricType === metricType);
  }

  count(): number {
    return this.templates.size;
  }

  private seedDefaults(): void {
    for (const template of SEED_FLEET_TEMPLATES) {
      this.register(template);
    }
  }
}

export const fleetRegistry = new FleetRegistry();
