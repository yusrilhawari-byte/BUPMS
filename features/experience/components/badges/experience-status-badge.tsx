import { STATUS, type ExperienceStatusId } from "@/features/experience/constants/design-tokens";
import { cn } from "@/lib/utils";

type ExperienceStatusBadgeProps = {
  status: ExperienceStatusId;
  label?: string;
  pulse?: boolean;
  className?: string;
};

export function ExperienceStatusBadge({ status, label, pulse, className }: ExperienceStatusBadgeProps) {
  const config = STATUS[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        config.ring,
        "bg-muted/40 text-foreground",
        pulse && status === "critical" && "status-pulse-critical",
        className
      )}
    >
      <span className={cn("size-1.5 rounded-full", config.dot)} aria-hidden />
      {label ?? config.label}
    </span>
  );
}
