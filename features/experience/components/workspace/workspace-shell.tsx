"use client";

import { PANEL_ELEVATION, SPACING } from "@/features/experience/constants/design-tokens";
import { WorkspaceFooter } from "@/features/experience/components/workspace/workspace-footer";
import { WorkspaceHeader } from "@/features/experience/components/workspace/workspace-header";
import { WorkspaceTabs } from "@/features/experience/components/workspace/workspace-tabs";
import { cn } from "@/lib/utils";

type WorkspaceShellProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
  tabs: Array<{ id: string; label: string }>;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  headerAction?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

/** APP-007 Part 2 — VS Code-style engineering workspace shell. */
export function WorkspaceShell({
  activeTab,
  onTabChange,
  tabs,
  children,
  title,
  subtitle,
  headerAction,
  footer,
  className,
}: WorkspaceShellProps) {
  return (
    <div className={cn("rounded-2xl border border-border/40 bg-card", PANEL_ELEVATION.base, className)}>
      <WorkspaceHeader title={title} subtitle={subtitle} action={headerAction} />
      <WorkspaceTabs tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} />
      <div className={cn(SPACING.cardPadding, "pt-0")}>{children}</div>
      <WorkspaceFooter>{footer}</WorkspaceFooter>
    </div>
  );
}
