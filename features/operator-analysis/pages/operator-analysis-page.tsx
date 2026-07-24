"use client";

import { useSearchParams } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import { useExperiencePage } from "@/features/experience/hooks/use-experience-page";
import { EngineeringWorkspace } from "@/features/experience/components/workspace/engineering-workspace";
import { OperatorAnalysisPanel } from "@/features/operator-analysis/components";
import { useOperatorAnalysis } from "@/features/operator-analysis/hooks";

export function OperatorAnalysisPage() {
  const { user, isLoading } = useUser();
  const searchParams = useSearchParams();
  const executionId = searchParams.get("execution") ?? undefined;
  const { report, isReady } = useOperatorAnalysis({ executionId });

  const { page } = useExperiencePage({
    userName: user?.fullName,
    pageTitle: "Engineering Analysis",
    pageDescription:
      "Operator-friendly view of plant health, performance, operational alerts, and recommended actions.",
    workspaceContent: isReady && report ? (
      <EngineeringWorkspace title="Engineering Analysis">
        <OperatorAnalysisPanel report={report} />
      </EngineeringWorkspace>
    ) : (
      <EngineeringWorkspace title="Engineering Analysis">
        <p className="text-sm text-muted-foreground">
          Complete a checkpoint on the production logsheet to generate live engineering analysis.
        </p>
      </EngineeringWorkspace>
    ),
  });

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.analysisRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading analysis…" />
      ) : !page ? (
        <LoadingState label="Building engineering operating system…" />
      ) : (
        <AppShell
          title="Engineering Analysis"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          {page}
        </AppShell>
      )}
    </ProtectedContent>
  );
}
