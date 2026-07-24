import { cn } from "@/lib/utils";

type ExperienceTrendBadgeProps = {
  direction: "up" | "down" | "flat";
  value: string;
  positive?: boolean;
  className?: string;
};

export function ExperienceTrendBadge({
  direction,
  value,
  positive,
  className,
}: ExperienceTrendBadgeProps) {
  const symbol = direction === "up" ? "▲" : direction === "down" ? "▼" : "—";
  const tone =
    direction === "flat"
      ? "text-muted-foreground"
      : positive
        ? "text-[var(--status-healthy)]"
        : "text-[var(--status-attention)]";

  return (
    <span className={cn("inline-flex items-center gap-1 text-xs font-medium tabular-nums", tone, className)}>
      <span aria-hidden>{symbol}</span>
      {value}
    </span>
  );
}
