import {
  buildOperatorAnalysisReport,
  buildOperatorDashboard,
} from "@/features/operator-analysis/builders/operator-analysis.builder";
import type {
  AnalysisBuildInput,
  AnalysisQuery,
  OperatorAnalysisReport,
  OperatorDashboard,
} from "@/features/operator-analysis/types";
import { engineeringExecutionService } from "@/features/engineering-execution/services";
import { engineeringSnapshotService } from "@/features/engineering-snapshot/services";

class OperatorAnalysisService {
  buildAnalysis(input: AnalysisBuildInput): OperatorAnalysisReport {
    return buildOperatorAnalysisReport(input);
  }

  buildSummary(input: AnalysisBuildInput): Pick<
    OperatorAnalysisReport,
    "plantHealth" | "overallStatus" | "confidenceScore" | "warnings" | "topRecommendations"
  > {
    const report = this.buildAnalysis(input);
    return {
      plantHealth: report.plantHealth,
      overallStatus: report.overallStatus,
      confidenceScore: report.confidenceScore,
      warnings: report.warnings,
      topRecommendations: report.topRecommendations,
    };
  }

  buildDashboard(input: AnalysisBuildInput): OperatorDashboard {
    return buildOperatorDashboard(input);
  }

  getHealth(input: AnalysisBuildInput): OperatorAnalysisReport["plantHealth"] {
    return this.buildAnalysis(input).plantHealth;
  }

  getRecommendations(input: AnalysisBuildInput): OperatorAnalysisReport["topRecommendations"] {
    return this.buildAnalysis(input).topRecommendations;
  }

  getWarnings(input: AnalysisBuildInput): string[] {
    return this.buildAnalysis(input).warnings;
  }

  resolveExecutionResult(query: AnalysisQuery) {
    if (query.executionId) {
      const execution = engineeringExecutionService.findExecution(query.executionId);
      if (!execution) return null;
      return {
        result: engineeringExecutionService.getExecutionResult(query.executionId),
        pipelineVersion: execution.pipelineVersion,
        pipelineDurationMs: execution.journal.durationMs,
        executionSuccess: execution.journal.success,
      };
    }

    if (query.snapshotId) {
      const execution = engineeringExecutionService.findExecutionBySnapshot(query.snapshotId);
      if (!execution) return null;
      return {
        result: engineeringExecutionService.getExecutionResult(execution.id),
        pipelineVersion: execution.pipelineVersion,
        pipelineDurationMs: execution.journal.durationMs,
        executionSuccess: execution.journal.success,
      };
    }

    if (query.checkpointId || query.missionId) {
      const snapshots = engineeringSnapshotService.listPipelineSnapshots({
        checkpointId: query.checkpointId,
        missionId: query.missionId,
      });
      const snapshot = snapshots[0];
      if (!snapshot) return null;
      const execution = engineeringExecutionService.findExecutionBySnapshot(snapshot.id);
      if (!execution) return null;
      return {
        result: engineeringExecutionService.getExecutionResult(execution.id),
        pipelineVersion: execution.pipelineVersion,
        pipelineDurationMs: execution.journal.durationMs,
        executionSuccess: execution.journal.success,
      };
    }

    return null;
  }

  buildAnalysisFromQuery(query: AnalysisQuery): OperatorAnalysisReport | null {
    const resolved = this.resolveExecutionResult(query);
    if (!resolved) return null;
    return this.buildAnalysis({
      result: resolved.result,
      pipelineVersion: resolved.pipelineVersion,
      pipelineDurationMs: resolved.pipelineDurationMs,
      executionSuccess: resolved.executionSuccess,
    });
  }
}

export const operatorAnalysisService = new OperatorAnalysisService();
