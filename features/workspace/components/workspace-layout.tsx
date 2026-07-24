"use client";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { WorkspaceBreadcrumb } from "@/features/workspace/components/workspace-breadcrumb";
import { WorkspaceDrawer } from "@/features/workspace/components/workspace-drawer";
import { WorkspaceEmptyState } from "@/features/workspace/components/workspace-empty-state";
import { WorkspaceErrorState } from "@/features/workspace/components/workspace-error-state";
import { WorkspaceHeader } from "@/features/workspace/components/workspace-header";
import { WorkspaceLoading } from "@/features/workspace/components/workspace-loading";
import { WorkspaceStatusBar } from "@/features/workspace/components/workspace-status-bar";
import { WorkspaceTabs } from "@/features/workspace/components/workspace-tabs";
import { WorkspaceToolbar } from "@/features/workspace/components/workspace-toolbar";
import type {
  WorkspaceBreadcrumbItem,
  WorkspaceDrawerData,
  WorkspaceEmptyStateData,
  WorkspaceErrorStateData,
  WorkspaceHeaderData,
  WorkspaceStatusBarData,
  WorkspaceTabId,
  WorkspaceToolbarData,
  WorkspaceViewState,
} from "@/features/workspace/types";
import { cn } from "@/lib/utils";

type WorkspaceLayoutProps = {
  breadcrumb: WorkspaceBreadcrumbItem[];
  header: WorkspaceHeaderData;
  toolbar: WorkspaceToolbarData;
  statusBar: WorkspaceStatusBarData;
  activeTab: string;
  onTabChange?: (tab: string) => void;
  tabs?: { id: string; label: string }[];
  viewState?: WorkspaceViewState;
  emptyState?: WorkspaceEmptyStateData;
  errorState?: WorkspaceErrorStateData;
  drawerOpen?: boolean;
  onDrawerOpenChange?: (open: boolean) => void;
  drawer?: WorkspaceDrawerData;
  children?: React.ReactNode;
  onQuickAction?: (actionId: string) => void;
  onRefresh?: () => void;
  onExport?: () => void;
  onFilter?: () => void;
  onEquipmentChange?: (equipmentId: string) => void;
  onShiftChange?: (shiftId: string) => void;
  onCompareChange?: (compareId: string) => void;
  persistentContent?: React.ReactNode;
  className?: string;
};

export function WorkspaceLayout({
  breadcrumb,
  header,
  toolbar,
  statusBar,
  activeTab,
  onTabChange,
  tabs,
  viewState = "content",
  emptyState,
  errorState,
  drawerOpen = false,
  onDrawerOpenChange,
  drawer,
  children,
  onQuickAction,
  onRefresh,
  onExport,
  onFilter,
  onEquipmentChange,
  onShiftChange,
  onCompareChange,
  persistentContent,
  className,
}: WorkspaceLayoutProps) {
  function renderContent() {
    if (viewState === "loading") {
      return <WorkspaceLoading />;
    }

    if (viewState === "error" && errorState) {
      return <WorkspaceErrorState data={errorState} />;
    }

    if (viewState === "empty" && emptyState) {
      return <WorkspaceEmptyState data={emptyState} />;
    }

    return children;
  }

  return (
    <div className="flex min-h-svh bg-[oklch(0.985_0.004_250)]">
      <AppSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <WorkspaceBreadcrumb items={breadcrumb} />
        <WorkspaceHeader data={header} onQuickAction={onQuickAction} />
        <WorkspaceToolbar
          data={toolbar}
          onRefresh={onRefresh}
          onExport={onExport}
          onFilter={onFilter}
          onEquipmentChange={onEquipmentChange}
          onShiftChange={onShiftChange}
          onCompareChange={onCompareChange}
        />

        <div className={cn("flex flex-1 flex-col", className)}>
          {persistentContent ? (
            <div className="px-4 pt-4 sm:px-6">{persistentContent}</div>
          ) : null}
          <WorkspaceTabs
            activeTab={activeTab}
            onTabChange={onTabChange}
            tabs={tabs}
          >
            {renderContent()}
          </WorkspaceTabs>
        </div>

        <WorkspaceStatusBar data={statusBar} />
      </div>

      {drawer ? (
        <WorkspaceDrawer
          open={drawerOpen}
          onOpenChange={onDrawerOpenChange ?? (() => {})}
          data={drawer}
          onExport={onExport}
        />
      ) : null}
    </div>
  );
}
