"use client";

import { MOTION_CLASSES } from "@/features/experience/constants/animation-system";
import { cn } from "@/lib/utils";

type WorkspaceTab = {
  id: string;
  label: string;
};

type WorkspaceTabsProps = {
  tabs: WorkspaceTab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
};

export function WorkspaceTabs({ tabs, activeTab, onTabChange, className }: WorkspaceTabsProps) {
  return (
    <div className={cn("flex flex-wrap gap-1 px-4 pb-3", className)} role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "rounded-lg px-3 py-2 text-sm font-medium",
            MOTION_CLASSES.hover,
            activeTab === tab.id
              ? "bg-muted text-foreground"
              : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
