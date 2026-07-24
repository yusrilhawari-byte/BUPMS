import type { HealthStatus } from "@/shared/interfaces";
import { cn } from "@/lib/utils";

export type { HealthStatus };

const STATUS_STYLES: Record<
  HealthStatus,
  { label: string; className: string }
> = {
  healthy: {
    label: "Healthy",
    className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  warning: {
    label: "Warning",
    className: "bg-amber-50 text-amber-700 ring-amber-200",
  },
  critical: {
    label: "Critical",
    className: "bg-red-50 text-red-700 ring-red-200",
  },
  neutral: {
    label: "Stable",
    className: "bg-slate-100 text-slate-600 ring-slate-200",
  },
};

type HealthBadgeProps = {
  status: HealthStatus;
  label?: string;
  className?: string;
};

export function HealthBadge({ status, label, className }: HealthBadgeProps) {
  const config = STATUS_STYLES[status];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        config.className,
        className
      )}
    >
      {label ?? config.label}
    </span>
  );
}
