import {
  Activity,
  Download,
  Droplets,
  Flame,
  TrendingUp,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/section-card";
import type { QuickActionItem } from "@/features/boiler-health/types";

const ACTION_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  performance: Activity,
  combustion: Flame,
  "water-treatment": Droplets,
  trend: TrendingUp,
  export: Download,
};

type QuickActionsCardProps = {
  actions: QuickActionItem[];
  onAction?: (actionId: string) => void;
};

export function QuickActionsCard({
  actions,
  onAction,
}: QuickActionsCardProps) {
  return (
    <SectionCard
      title="Quick Actions"
      description="Navigate to related boiler workspace sections."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-2">
        {actions.map((action) => {
          const Icon = ACTION_ICONS[action.id] ?? Activity;
          return (
            <Button
              key={action.id}
              variant="outline"
              className="h-11 justify-start"
              onClick={() => onAction?.(action.id)}
            >
              <Icon />
              {action.label}
            </Button>
          );
        })}
      </div>
    </SectionCard>
  );
}
