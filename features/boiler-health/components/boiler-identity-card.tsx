import { Clock3, Cog, Flame, Hash } from "lucide-react";

import { HealthBadge } from "@/components/ui/health-badge";
import { SectionCard } from "@/components/ui/section-card";
import type { BoilerIdentity } from "@/features/boiler-health/types";

type BoilerIdentityCardProps = {
  identity: BoilerIdentity;
};

export function BoilerIdentityCard({ identity }: BoilerIdentityCardProps) {
  const fields = [
    { icon: Hash, label: "Equipment ID", value: identity.equipmentId },
    { icon: Cog, label: "Capacity", value: identity.capacity },
    { icon: Flame, label: "Boiler Type", value: identity.boilerType },
    { icon: Flame, label: "Fuel Type", value: identity.fuelType },
    { icon: Clock3, label: "Running Hours", value: identity.runningHours },
    { icon: Clock3, label: "Last Updated", value: identity.lastUpdated },
  ];

  return (
    <SectionCard title="Boiler Identity" description={identity.boilerName}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <HealthBadge status={identity.status} label={identity.statusLabel} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {fields.map((field) => {
            const Icon = field.icon;
            return (
              <div
                key={field.label}
                className="flex items-start gap-3 rounded-lg border border-border/70 bg-muted/10 px-3 py-2.5"
              >
                <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{field.label}</p>
                  <p className="text-sm font-medium">{field.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionCard>
  );
}
