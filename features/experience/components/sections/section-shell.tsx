"use client";

import { ChevronDown } from "lucide-react";
import { useState, type ReactNode } from "react";

import {
  COMPOSITE,
  FOCUS,
  LOADING,
  SPACING,
  TRANSITIONS,
  TYPOGRAPHY,
} from "@/features/experience/constants/design-tokens";
import { productLabel } from "@/features/experience/constants/product-language";
import type { ExperienceSectionId } from "@/features/experience/components/sections/section-registry";
import { getSectionMeta } from "@/features/experience/components/sections/section-registry";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  sectionId: ExperienceSectionId;
  title?: string;
  description?: string;
  toolbar?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyMessage?: string;
  className?: string;
};

export function SectionShell({
  sectionId,
  title,
  description,
  toolbar,
  footer,
  children,
  collapsible,
  defaultCollapsed,
  isLoading,
  isEmpty,
  emptyMessage = "No engineering data available.",
  className,
}: SectionShellProps) {
  const meta = getSectionMeta(sectionId);
  const canCollapse = collapsible ?? meta.collapsible;
  const [collapsed, setCollapsed] = useState(defaultCollapsed ?? meta.defaultCollapsed);

  const headerTitle = title ?? meta.label;

  return (
    <section
      className={cn(COMPOSITE.section, "overflow-hidden", className)}
      aria-label={headerTitle}
      data-section={sectionId}
    >
      <div className={cn("flex items-start justify-between gap-4 border-b border-border/20 px-6 py-4", SPACING.headerPadding)}>
        <div className="min-w-0 flex-1">
          {canCollapse ? (
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              className={cn("flex w-full items-center gap-2 text-left", FOCUS.ring, TRANSITIONS.hover)}
              aria-expanded={!collapsed}
            >
              <ChevronDown className={cn("size-4 shrink-0 transition-transform duration-200", collapsed && "-rotate-90")} />
              <h2 className={TYPOGRAPHY.sectionTitle}>{headerTitle}</h2>
            </button>
          ) : (
            <h2 className={TYPOGRAPHY.sectionTitle}>{headerTitle}</h2>
          )}
          {description ? <p className={cn("mt-1", TYPOGRAPHY.sectionDescription)}>{description}</p> : null}
        </div>
        {toolbar ? <SectionToolbar>{toolbar}</SectionToolbar> : null}
      </div>

      {!collapsed ? (
        <SectionBody isLoading={isLoading} isEmpty={isEmpty} emptyMessage={emptyMessage}>
          {children}
        </SectionBody>
      ) : null}

      {footer && !collapsed ? <SectionFooter>{footer}</SectionFooter> : null}
    </section>
  );
}

export function SectionToolbar({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex shrink-0 flex-wrap items-center gap-2", className)}>{children}</div>;
}

export function SectionBody({
  children,
  isLoading,
  isEmpty,
  emptyMessage,
  className,
}: {
  children: ReactNode;
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyMessage?: string;
  className?: string;
}) {
  if (isLoading) {
    return (
      <div className={cn("space-y-3 p-6", className)} aria-busy="true">
        <div className={cn("h-4 w-1/3", LOADING.skeleton)} />
        <div className={cn("h-20 w-full", LOADING.skeleton)} />
        <div className={cn("h-20 w-full", LOADING.skeleton)} />
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className={cn("p-6 text-sm text-muted-foreground", className)}>
        {emptyMessage ?? `No ${productLabel("card").toLowerCase()} data.`}
      </div>
    );
  }

  return <div className={cn(SPACING.cardPadding, className)}>{children}</div>;
}

export function SectionFooter({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("border-t border-border/20 px-6 py-3 text-xs text-muted-foreground", className)}>
      {children}
    </div>
  );
}
