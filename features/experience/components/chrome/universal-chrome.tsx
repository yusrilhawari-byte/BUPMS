"use client";

import { SPACING } from "@/features/experience/constants/design-tokens";
import { cn } from "@/lib/utils";

type UniversalChromeProps = {
  statusStrip: React.ReactNode;
  workspaceHeader?: React.ReactNode;
  children: React.ReactNode;
  evidenceDrawer?: React.ReactNode;
  internalDrawer?: React.ReactNode;
  toolbar?: React.ReactNode;
  className?: string;
};

/**
 * APP-007 Sprint 1 Part 11 — Universal Chrome.
 * Status strip · workspace header · page body · drawers.
 */
export function UniversalChrome({
  statusStrip,
  workspaceHeader,
  children,
  evidenceDrawer,
  internalDrawer,
  toolbar,
  className,
}: UniversalChromeProps) {
  return (
    <div className={cn("flex flex-col", SPACING.sectionGap, className)}>
      {statusStrip}
      {workspaceHeader}
      {toolbar ? <div className="flex justify-end">{toolbar}</div> : null}
      {children}
      {evidenceDrawer}
      {internalDrawer}
    </div>
  );
}
