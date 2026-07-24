"use client";

import Link from "next/link";

import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { COMPOSITE, TRANSITIONS, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import type { MiniPlantEquipmentView } from "@/features/experience/types/executive-view.types";
import { cn } from "@/lib/utils";

type MiniPlantStatusMapProps = {
  equipment: MiniPlantEquipmentView[];
  className?: string;
  onSelect?: (equipment: MiniPlantEquipmentView) => void;
};

export function MiniPlantStatusMap({ equipment, className, onSelect }: MiniPlantStatusMapProps) {
  return (
    <section className={cn(COMPOSITE.card, "p-6 sm:p-8", className)} aria-label="Mini plant status map">
      <h2 className={TYPOGRAPHY.sectionTitle}>Plant Status Map</h2>
      <p className="mb-6 mt-1 text-sm text-muted-foreground">Equipment health overview — click to navigate</p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {equipment.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={(e) => {
              if (onSelect) {
                e.preventDefault();
                onSelect(item);
              }
            }}
            className={cn(
              "flex items-center justify-between rounded-xl border border-border/30 bg-muted/10 px-4 py-3",
              TRANSITIONS.fast,
              "hover:border-border/60 hover:bg-muted/20"
            )}
          >
            <span className="text-sm font-medium">{item.name}</span>
            <ExperienceStatusBadge status={item.status} />
          </Link>
        ))}
      </div>
    </section>
  );
}
