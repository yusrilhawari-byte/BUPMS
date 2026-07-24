"use client";

import { useCallback, useState } from "react";

import { Button } from "@/components/ui/button";
import { ModuleValidationCard } from "@/features/system-validation/components/module-validation-card";
import { PipelineValidationCard } from "@/features/system-validation/components/pipeline-validation-card";
import { RecommendationCard } from "@/features/system-validation/components/recommendation-card";
import { SystemStatusCard } from "@/features/system-validation/components/system-status-card";
import { ValidationCard } from "@/features/system-validation/components/validation-card";
import { ValidationScoreCard } from "@/features/system-validation/components/validation-score-card";
import { ValidationSummary } from "@/features/system-validation/components/validation-summary";
import { ValidationTimeline } from "@/features/system-validation/components/validation-timeline";
import { systemValidationService } from "@/features/system-validation/services";
import type { SystemValidationReport } from "@/features/system-validation/types";

type ValidationDashboardProps = {
  reports: SystemValidationReport[];
  selected: SystemValidationReport | null;
  onSelect: (report: SystemValidationReport) => void;
  canRun: boolean;
  onRefresh: () => void;
};

export function ValidationDashboard({
  reports,
  selected,
  onSelect,
  canRun,
  onRefresh,
}: ValidationDashboardProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRun = useCallback(() => {
    if (!canRun) return;
    try {
      setIsRunning(true);
      setError(null);
      const report = systemValidationService.runValidation();
      onSelect(report);
      onRefresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Validation failed.");
    } finally {
      setIsRunning(false);
    }
  }, [canRun, onRefresh, onSelect]);

  const active = selected ?? reports[0] ?? null;
  const timeline = active ? systemValidationService.getTimeline(active) : [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          End-to-end validation across the complete BUPMS operational lifecycle using existing public
          service APIs only.
        </p>
        {canRun ? (
          <Button onClick={handleRun} disabled={isRunning}>
            {isRunning ? "Running Validation…" : "Run Validation"}
          </Button>
        ) : null}
      </div>

      {error ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      ) : null}

      {active ? (
        <>
          <SystemStatusCard status={active.overallStatus} score={active.overallScore} />
          <ValidationSummary report={active} />
          <ValidationScoreCard report={active} />
          <PipelineValidationCard stages={active.pipelineResults} />
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {active.moduleResults.map((mod) => (
              <ModuleValidationCard key={mod.moduleName} module={mod} />
            ))}
          </div>
          <div className="grid gap-4 xl:grid-cols-2">
            <ValidationTimeline entries={timeline} />
            <RecommendationCard report={active} />
          </div>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          No validation reports yet. Run validation to verify system readiness.
        </p>
      )}

      {reports.length > 0 ? (
        <section className="space-y-3">
          <h3 className="text-sm font-medium">Validation History</h3>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {reports.slice(0, 9).map((report) => (
              <ValidationCard
                key={report.validationId}
                report={report}
                selected={active?.validationId === report.validationId}
                onSelect={onSelect}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
