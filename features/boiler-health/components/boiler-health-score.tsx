import { HealthBadge } from "@/components/ui/health-badge";
import { SectionCard } from "@/components/ui/section-card";
import type { BoilerHealthScoreData } from "@/features/boiler-health/types";
import { cn } from "@/lib/utils";

type BoilerHealthScoreProps = {
  data: BoilerHealthScoreData;
};

export function BoilerHealthScore({ data }: BoilerHealthScoreProps) {
  return (
    <SectionCard
      title="Overall Health Score"
      description="Composite boiler health assessment"
    >
      <div className="flex flex-col items-center gap-4 py-2 text-center sm:flex-row sm:text-left">
        <div
          className={cn(
            "flex size-28 shrink-0 items-center justify-center rounded-full border-4",
            data.status === "healthy" && "border-emerald-200 bg-emerald-50",
            data.status === "warning" && "border-amber-200 bg-amber-50",
            data.status === "critical" && "border-red-200 bg-red-50",
            data.status === "neutral" && "border-slate-200 bg-slate-50"
          )}
        >
          <span className="text-4xl font-semibold tracking-tight">
            {data.score}
          </span>
        </div>

        <div className="space-y-2">
          <HealthBadge status={data.status} />
          <p className="text-lg font-semibold">{data.category}</p>
          <p className="text-sm text-muted-foreground">
            Score out of 100 based on efficiency, combustion, feedwater, steam,
            water treatment, and alarm status.
          </p>
        </div>
      </div>
    </SectionCard>
  );
}
