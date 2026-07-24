import { Clock3 } from "lucide-react";

import { HealthBadge } from "@/components/ui/health-badge";
import { Button } from "@/components/ui/button";
import type { WorkspaceHeaderData } from "@/features/workspace/types";
import { cn } from "@/lib/utils";

type WorkspaceHeaderProps = {
  data: WorkspaceHeaderData;
  onQuickAction?: (actionId: string) => void;
  className?: string;
};

export function WorkspaceHeader({
  data,
  onQuickAction,
  className,
}: WorkspaceHeaderProps) {
  return (
    <header
      className={cn(
        "border-b border-border/70 bg-white px-4 py-4 sm:px-6",
        className
      )}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-medium tracking-wide text-primary uppercase">
              {data.moduleName}
            </p>
            <HealthBadge
              status={data.status}
              label={data.statusLabel}
            />
          </div>
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {data.equipmentName}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {data.healthScore !== undefined ? (
              <span>
                Health:{" "}
                <span className="font-medium text-foreground">
                  {data.healthScore}/100
                </span>
              </span>
            ) : null}
            {data.riskLevel ? (
              <>
                <span className="hidden sm:inline">·</span>
                <span>
                  Risk:{" "}
                  <span className="font-medium text-foreground">
                    {data.riskLevel}
                  </span>
                </span>
              </>
            ) : null}
            {data.owner ? (
              <>
                <span className="hidden sm:inline">·</span>
                <span>
                  Owner:{" "}
                  <span className="font-medium text-foreground">{data.owner}</span>
                </span>
              </>
            ) : null}
            {data.confidence !== undefined ? (
              <>
                <span className="hidden sm:inline">·</span>
                <span>
                  Confidence:{" "}
                  <span className="font-medium text-foreground">
                    {data.confidence}%
                  </span>
                </span>
              </>
            ) : null}
            <span className="hidden sm:inline">·</span>
            <span>
              Shift:{" "}
              <span className="font-medium text-foreground">{data.shift}</span>
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="flex items-center gap-1">
              <Clock3 className="size-3.5" />
              Last Update:{" "}
              <span className="font-medium text-foreground">
                {data.lastUpdate}
              </span>
            </span>
          </div>
        </div>

        {data.quickActions && data.quickActions.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {data.quickActions.map((action) => (
              <Button
                key={action.id}
                variant={action.id === "view-evidence" ? "default" : "outline"}
                size="sm"
                onClick={() => onQuickAction?.(action.id)}
              >
                {action.label}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  );
}
