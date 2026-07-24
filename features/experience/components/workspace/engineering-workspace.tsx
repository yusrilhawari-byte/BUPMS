"use client";

import { WorkspaceShell } from "@/features/experience/components/workspace/workspace-shell";
import { WORKSPACE_TABS } from "@/features/experience/components/workspace/workspace-tabs-config";
import { useInvestigation } from "@/features/experience/hooks/use-investigation";

type EngineeringWorkspaceProps = {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  tabs?: Array<{ id: string; label: string }>;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
  className?: string;
};

/** APP-007 Part 2 — Engineering Workspace with persisted tab memory. */
export function EngineeringWorkspace({
  activeTab,
  onTabChange,
  tabs = [...WORKSPACE_TABS],
  children,
  title,
  subtitle,
  footer,
  className,
}: EngineeringWorkspaceProps) {
  const investigation = useInvestigation();
  const tab = activeTab ?? investigation.workspaceMemory.activeTab;
  const handleTabChange = onTabChange ?? ((id) => investigation.setActiveTab(id as typeof investigation.workspaceMemory.activeTab));

  return (
    <WorkspaceShell
      activeTab={tab}
      onTabChange={handleTabChange}
      tabs={tabs}
      title={title}
      subtitle={subtitle}
      footer={footer}
      className={className}
    >
      {children}
    </WorkspaceShell>
  );
}

export { WORKSPACE_TABS } from "@/features/experience/components/workspace/workspace-tabs-config";
