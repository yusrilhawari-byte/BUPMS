"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/section-card";
import { buildBoilerInvestigationRoute, buildBoilerRankingRoute } from "@/lib/constants/investigation-routes";
import type { IBoilerRanking } from "@/shared/interfaces";
import type { QuickActionItem } from "@/features/dashboard/data/quick-action-data";
import { cn } from "@/lib/utils";

type BoilerRankingSectionProps = {
  ranking: IBoilerRanking[];
};

export function BoilerRankingSection({ ranking }: BoilerRankingSectionProps) {
  return (
    <SectionCard title="Boiler Ranking" description="Today's efficiency ranking.">
      <div className="space-y-3">
        {ranking.map((boiler) => {
          const href = buildBoilerRankingRoute(boiler.id);

          return (
            <Link
              key={boiler.id}
              href={href}
              className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/10 px-4 py-3 transition-colors hover:bg-muted/20"
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full text-sm font-semibold",
                    boiler.rank === 1
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {boiler.rank}
                </span>
                <div>
                  <p className="text-sm font-medium">{boiler.name}</p>
                  <p className="text-xs text-muted-foreground">Efficiency</p>
                </div>
              </div>
              <p className="text-lg font-semibold">{boiler.efficiency}%</p>
            </Link>
          );
        })}
      </div>
    </SectionCard>
  );
}

type QuickActionsSectionProps = {
  actions: QuickActionItem[];
  onAction?: (actionId: string, href: string) => void;
};

export function QuickActionsSection({
  actions,
  onAction,
}: QuickActionsSectionProps) {
  const router = useRouter();

  return (
    <SectionCard title="Quick Actions" description="Frequent operational shortcuts.">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-2">
        {actions.map((action) => {
          const href =
            action.id === "boiler"
              ? buildBoilerInvestigationRoute("issue-1")
              : action.href;

          return (
            <Button
              key={action.id}
              variant="outline"
              className="h-11 justify-start"
              onClick={() =>
                onAction
                  ? onAction(action.id, href)
                  : router.push(href)
              }
            >
              {action.label}
            </Button>
          );
        })}
      </div>
    </SectionCard>
  );
}
