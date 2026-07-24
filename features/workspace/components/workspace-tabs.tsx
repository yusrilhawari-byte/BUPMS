"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  WORKSPACE_TABS,
  type WorkspaceTabId,
} from "@/features/workspace/types";
import { cn } from "@/lib/utils";

type WorkspaceTabsProps = {
  activeTab: string;
  onTabChange?: (tab: string) => void;
  tabs?: { id: string; label: string }[];
  children: React.ReactNode;
  className?: string;
};

export function WorkspaceTabs({
  activeTab,
  onTabChange,
  tabs = WORKSPACE_TABS,
  children,
  className,
}: WorkspaceTabsProps) {
  return (
    <Tabs
      value={activeTab}
      onValueChange={(value) => onTabChange?.(value)}
      className={cn("flex flex-1 flex-col", className)}
    >
      <div className="overflow-x-auto border-b border-border/70 bg-white px-4 sm:px-6">
        <TabsList variant="line" className="h-10 w-max min-w-full justify-start bg-transparent">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} className="px-4">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <TabsContent value={activeTab} className="flex-1 px-4 py-6 sm:px-6">
        {children}
      </TabsContent>
    </Tabs>
  );
}
