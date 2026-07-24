"use client";

import { useState } from "react";

import { SectionCard } from "@/components/ui/section-card";
import { Card, CardContent } from "@/components/ui/card";
import { WorkspaceLayout } from "@/features/workspace/components/workspace-layout";
import {
  WORKSPACE_PLACEHOLDER_DRAWER,
  WORKSPACE_PLACEHOLDER_EMPTY,
  WORKSPACE_PLACEHOLDER_ERROR,
  WORKSPACE_PLACEHOLDER_HEADER,
  WORKSPACE_PLACEHOLDER_STATUS,
  WORKSPACE_PLACEHOLDER_TOOLBAR,
} from "@/features/workspace/data/placeholder";
import type { WorkspaceTabId, WorkspaceViewState } from "@/features/workspace/types";

type WorkspaceFrameworkDemoProps = {
  /** Override view state for previewing loading/error/empty states */
  previewState?: WorkspaceViewState;
};

export function WorkspaceFrameworkDemo({
  previewState = "content",
}: WorkspaceFrameworkDemoProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTabId>("overview");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [viewState, setViewState] = useState<WorkspaceViewState>(previewState);

  function handleQuickAction(actionId: string) {
    if (actionId === "view-evidence") {
      setDrawerOpen(true);
    }
  }

  function handleRetry() {
    setViewState("content");
  }

  return (
    <WorkspaceLayout
      breadcrumb={[
        { label: "BUPMS", href: "/mission-control" },
        { label: "Workspace Framework" },
        { label: "Equipment A-01" },
      ]}
      header={WORKSPACE_PLACEHOLDER_HEADER}
      toolbar={WORKSPACE_PLACEHOLDER_TOOLBAR}
      statusBar={WORKSPACE_PLACEHOLDER_STATUS}
      activeTab={activeTab}
      onTabChange={(tab) => setActiveTab(tab as WorkspaceTabId)}
      viewState={viewState}
      emptyState={WORKSPACE_PLACEHOLDER_EMPTY}
      errorState={{
        ...WORKSPACE_PLACEHOLDER_ERROR,
        onRetry: handleRetry,
      }}
      drawerOpen={drawerOpen}
      onDrawerOpenChange={setDrawerOpen}
      drawer={WORKSPACE_PLACEHOLDER_DRAWER}
      onQuickAction={handleQuickAction}
      onRefresh={() => {
        setViewState("loading");
        setTimeout(() => setViewState("content"), 1200);
      }}
      onExport={() => setDrawerOpen(true)}
    >
      <div className="space-y-6">
        <SectionCard
          title="Workspace Framework Preview"
          description="Reusable layout for all engineering modules. Decision first, evidence always available."
        >
          <p className="text-sm leading-relaxed text-muted-foreground">
            This is the shared workspace shell — not a specific engineering
            module. Boiler, Water Treatment, Combustion, and other modules will
            compose this framework with their own data and domain calculations.
          </p>
        </SectionCard>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Active Tab", value: activeTab },
            { label: "View State", value: viewState },
            { label: "Drawer", value: drawerOpen ? "Open" : "Closed" },
          ].map((item) => (
            <Card key={item.label} className="bg-white shadow-sm">
              <CardContent className="pt-5">
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="mt-1 text-lg font-semibold capitalize">
                  {item.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <SectionCard
          title="Preview View States"
          description="Test loading, empty, and error states."
        >
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["content", "Content"],
                ["loading", "Loading"],
                ["empty", "Empty"],
                ["error", "Error"],
              ] as const
            ).map(([state, label]) => (
              <button
                key={state}
                type="button"
                onClick={() => setViewState(state)}
                className="rounded-lg border border-border/70 bg-white px-3 py-1.5 text-sm transition-colors hover:bg-muted/30"
              >
                {label}
              </button>
            ))}
          </div>
        </SectionCard>
      </div>
    </WorkspaceLayout>
  );
}
