"use client";

import Link from "next/link";

import { HealthBadge } from "@/components/ui/health-badge";
import { SectionCard } from "@/components/ui/section-card";
import { Card, CardContent } from "@/components/ui/card";
import type { IPlantHealth } from "@/shared/interfaces";
import { cn } from "@/lib/utils";

const PLANT_HEALTH_ROUTES: Record<string, string> = {
  boiler: "/boiler?health=true&openEvidence=true",
};

type PlantHealthSectionProps = {
  metrics: IPlantHealth[];
};

export function PlantHealthSection({ metrics }: PlantHealthSectionProps) {
  return (
    <SectionCard
      title="Plant Health"
      description="System-wide health status across major plant areas."
      contentClassName="overflow-x-auto"
    >
      <div className="grid min-w-[720px] gap-4 md:grid-cols-2 xl:grid-cols-5">
        {metrics.map((metric) => {
          const href = PLANT_HEALTH_ROUTES[metric.id];
          const card = (
            <Card
              className={cn(
                "bg-white shadow-sm transition-colors",
                href && "cursor-pointer hover:bg-muted/20"
              )}
            >
              <CardContent className="space-y-3 pt-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">{metric.label}</p>
                  <HealthBadge status={metric.status} />
                </div>
                <p className="text-3xl font-semibold tracking-tight">
                  {metric.score}
                  <span className="ml-1 text-sm font-normal text-muted-foreground">
                    /100
                  </span>
                </p>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      metric.status === "healthy" && "bg-emerald-500",
                      metric.status === "warning" && "bg-amber-500",
                      metric.status === "critical" && "bg-red-500",
                      metric.status === "neutral" && "bg-slate-400"
                    )}
                    style={{ width: `${metric.score}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          );

          return href ? (
            <Link key={metric.id} href={href}>
              {card}
            </Link>
          ) : (
            <div key={metric.id}>{card}</div>
          );
        })}
      </div>
    </SectionCard>
  );
}
