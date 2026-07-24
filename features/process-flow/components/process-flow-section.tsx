"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";

import { HealthBadge } from "@/components/ui/health-badge";
import { SectionCard } from "@/components/ui/section-card";
import { Card, CardContent } from "@/components/ui/card";
import type { IProcessEquipment } from "@/shared/interfaces";
import { cn } from "@/lib/utils";

type ProcessFlowSectionProps = {
  equipment: IProcessEquipment[];
  onEquipmentNavigate?: (equipmentId: string) => void;
};

export function ProcessFlowSection({
  equipment,
  onEquipmentNavigate,
}: ProcessFlowSectionProps) {
  const [selectedId, setSelectedId] = useState(equipment[0]?.id);

  return (
    <SectionCard
      title="Process Flow"
      description="Click equipment cards to inspect process state."
      contentClassName="overflow-x-auto"
    >
      <div className="flex min-w-[960px] items-stretch gap-2">
        {equipment.map((item, index) => {
          const isSelected = selectedId === item.id;

          return (
            <div key={item.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  onEquipmentNavigate?.(item.id);
                }}
                className="text-left"
              >
                <Card
                  className={cn(
                    "w-36 bg-white shadow-sm transition-colors hover:bg-muted/20",
                    isSelected && "ring-2 ring-primary/30"
                  )}
                >
                  <CardContent className="space-y-3 pt-5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium">{item.label}</p>
                      <HealthBadge status={item.status} />
                    </div>
                    <p className="text-xs text-muted-foreground">{item.metric}</p>
                  </CardContent>
                </Card>
              </button>

              {index < equipment.length - 1 ? (
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
              ) : null}
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
