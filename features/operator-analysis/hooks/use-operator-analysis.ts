"use client";

import { useMemo } from "react";

import { operatorAnalysisService } from "@/features/operator-analysis/services";
import type { AnalysisQuery } from "@/features/operator-analysis/types";

export function useOperatorAnalysis(query: AnalysisQuery, refreshKey?: string | number) {
  const resolved = useMemo(
    () => operatorAnalysisService.resolveExecutionResult(query),
    [query.executionId, query.snapshotId, query.checkpointId, query.missionId, refreshKey]
  );

  const report = useMemo(() => {
    if (!resolved) return null;
    return operatorAnalysisService.buildAnalysis({
      result: resolved.result,
      pipelineVersion: resolved.pipelineVersion,
      pipelineDurationMs: resolved.pipelineDurationMs,
      executionSuccess: resolved.executionSuccess,
    });
  }, [resolved]);

  const dashboard = useMemo(() => {
    if (!resolved) return null;
    return operatorAnalysisService.buildDashboard({
      result: resolved.result,
      pipelineVersion: resolved.pipelineVersion,
      pipelineDurationMs: resolved.pipelineDurationMs,
      executionSuccess: resolved.executionSuccess,
    });
  }, [resolved]);

  const isReady =
    report !== null &&
    (report.executionSuccess ||
      report.plantHealth.score > 0 ||
      report.topRecommendations.length > 0 ||
      report.activeAlarms.length > 0);

  return { report, dashboard, isReady, resolved };
}
