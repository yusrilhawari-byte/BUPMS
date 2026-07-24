import { AlertTriangle, Wifi, WifiOff } from "lucide-react";

import type { WorkspaceStatusBarData } from "@/features/workspace/types";
import { cn } from "@/lib/utils";

type WorkspaceStatusBarProps = {
  data: WorkspaceStatusBarData;
  className?: string;
};

const CONNECTION_CONFIG = {
  connected: {
    icon: Wifi,
    label: "Connected",
    className: "text-emerald-600",
  },
  degraded: {
    icon: AlertTriangle,
    label: "Degraded",
    className: "text-amber-600",
  },
  disconnected: {
    icon: WifiOff,
    label: "Disconnected",
    className: "text-red-600",
  },
} as const;

export function WorkspaceStatusBar({
  data,
  className,
}: WorkspaceStatusBarProps) {
  const connection = CONNECTION_CONFIG[data.connectionStatus];
  const ConnectionIcon = connection.icon;

  return (
    <footer
      className={cn(
        "flex flex-col gap-2 border-t border-border/70 bg-white px-4 py-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6",
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-4">
        <span className={cn("flex items-center gap-1.5", connection.className)}>
          <ConnectionIcon className="size-3.5" />
          {connection.label}
        </span>
        <span>{data.dataQuality}</span>
        {data.activeAlarms > 0 ? (
          <span className="font-medium text-amber-600">
            {data.activeAlarms} active alarm{data.activeAlarms !== 1 ? "s" : ""}
          </span>
        ) : null}
      </div>
      {data.message ? <span>{data.message}</span> : null}
    </footer>
  );
}
