import { Badge } from "@/components/ui/badge";
import { OVERALL_STATUS_COLORS } from "@/features/system-validation/constants";
import type { OverallReadinessStatus } from "@/features/system-validation/types";
import { cn } from "@/lib/utils";

type SystemStatusCardProps = {
  status: OverallReadinessStatus;
  score: number;
  className?: string;
};

export function SystemStatusCard({ status, score, className }: SystemStatusCardProps) {
  const isProductReady = status === "PRODUCTION READY";

  return (
    <div
      className={cn(
        "rounded-2xl border p-6",
        isProductReady ? "border-teal-300 bg-teal-50/60" : "border-border/60 bg-card",
        className
      )}
    >
      <p className="text-sm text-muted-foreground">System Status</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Badge variant="outline" className={cn("text-sm font-semibold", OVERALL_STATUS_COLORS[status])}>
          {isProductReady ? "BUPMS v1.0 PRODUCT READY" : status}
        </Badge>
        <span className="text-3xl font-bold">{score}%</span>
      </div>
    </div>
  );
}
