"use client";

import { TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import { productLabel } from "@/features/experience/constants/product-language";
import { cn } from "@/lib/utils";

type WorkspaceHeaderProps = {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
};

export function WorkspaceHeader({ title, subtitle, action, className }: WorkspaceHeaderProps) {
  return (
    <div className={cn("flex flex-wrap items-start justify-between gap-4 border-b border-border/20 px-4 pb-4 pt-4", className)}>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {productLabel("workspace")}
        </p>
        {title ? <h3 className={cn("mt-1", TYPOGRAPHY.sectionTitle)}>{title}</h3> : null}
        {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}
