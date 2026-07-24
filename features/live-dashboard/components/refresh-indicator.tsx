import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type RefreshIndicatorProps = {
  isRefreshing: boolean;
  lastRefreshedAt: string | null;
  pollIntervalMs: number;
  className?: string;
};

export function RefreshIndicator({
  isRefreshing,
  lastRefreshedAt,
  pollIntervalMs,
  className,
}: RefreshIndicatorProps) {
  return (
    <div className={cn("flex items-center gap-2 text-xs text-muted-foreground", className)}>
      <Badge variant="outline" className={isRefreshing ? "border-blue-300 text-blue-700" : ""}>
        {isRefreshing ? "Refreshing…" : "Live"}
      </Badge>
      <span>Poll every {pollIntervalMs / 1000}s</span>
      {lastRefreshedAt ? (
        <span>· Updated {new Date(lastRefreshedAt).toLocaleTimeString()}</span>
      ) : null}
    </div>
  );
}
