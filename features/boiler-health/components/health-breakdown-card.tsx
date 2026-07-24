import { HealthBadge } from "@/components/ui/health-badge";
import { SectionCard } from "@/components/ui/section-card";
import type { HealthBreakdownItem } from "@/features/boiler-health/types";
import { cn } from "@/lib/utils";

type HealthBreakdownCardProps = {
  items: HealthBreakdownItem[];
};

export function HealthBreakdownCard({ items }: HealthBreakdownCardProps) {
  return (
    <SectionCard
      title="Health Breakdown"
      description="Category-level health scores"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-border/70 bg-muted/10 px-4 py-3"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium">{item.label}</p>
              <HealthBadge status={item.status} />
            </div>
            <p className="mt-2 text-2xl font-semibold">
              {item.score}
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                /100
              </span>
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full",
                  item.status === "healthy" && "bg-emerald-500",
                  item.status === "warning" && "bg-amber-500",
                  item.status === "critical" && "bg-red-500",
                  item.status === "neutral" && "bg-slate-400"
                )}
                style={{ width: `${item.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
