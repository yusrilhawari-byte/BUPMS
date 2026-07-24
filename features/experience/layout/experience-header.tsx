"use client";

import { Bell, Clock3, RefreshCw, UserCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BACKGROUND, SPACING, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import { ElevationStatusBadge } from "@/features/privilege-elevation/components/elevation-status-badge";
import { cn } from "@/lib/utils";

export type ExperienceHeaderProps = {
  title: string;
  subtitle?: string;
  lastUpdate?: string;
  shift?: string;
  userName?: string;
  className?: string;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  actions?: React.ReactNode;
};

export function ExperienceHeader({
  title,
  subtitle = "Mission-critical engineering platform",
  lastUpdate,
  shift,
  userName,
  className,
  onRefresh,
  isRefreshing = false,
  actions,
}: ExperienceHeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex flex-col gap-4 border-b border-border/40",
        BACKGROUND.header,
        SPACING.headerPadding,
        "lg:flex-row lg:items-center lg:justify-between",
        className
      )}
    >
      <div className="pl-10 lg:pl-0">
        <h1 className={TYPOGRAPHY.pageTitle}>{title}</h1>
        <p className={TYPOGRAPHY.sectionDescription}>{subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {lastUpdate ? (
          <div className="flex items-center gap-2 rounded-lg border border-border/40 bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
            <Clock3 className="size-3.5" />
            <span>
              Last Update: <span className="font-medium text-foreground">{lastUpdate}</span>
            </span>
          </div>
        ) : null}

        {onRefresh ? (
          <Button
            variant="outline"
            size="sm"
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label="Refresh data"
          >
            <RefreshCw className={cn(isRefreshing && "animate-spin")} />
            Refresh
          </Button>
        ) : null}

        <ElevationStatusBadge />

        {shift ? (
          <div className="rounded-lg border border-border/40 bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
            Shift: <span className="font-medium text-foreground">{shift}</span>
          </div>
        ) : null}

        {actions}

        <Button variant="outline" size="icon" aria-label="Notifications">
          <Bell />
        </Button>

        {userName ? (
          <div className="flex items-center gap-2 rounded-lg border border-border/40 px-3 py-2">
            <UserCircle2 className="size-4 text-muted-foreground" />
            <span className="text-sm font-medium">{userName}</span>
          </div>
        ) : null}
      </div>
    </header>
  );
}
