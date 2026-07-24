import type { EngineeringSessionStatus } from "@/features/engineering-session/types";
import { missionControlSummaryProjection } from "@/features/platform-runtime/projection-engine/projections/mission-control-summary.projection";

export type SessionWorkflowSummary = {
  draft: number;
  submitted: number;
  approved: number;
  rejected: number;
  closed: number;
  total: number;
  recentSessions: Array<{
    id: string;
    boiler: string;
    status: EngineeringSessionStatus | "rejected";
    operator: string;
    updatedAt: string;
  }>;
};

const EMPTY_SUMMARY: SessionWorkflowSummary = {
  draft: 0,
  submitted: 0,
  approved: 0,
  rejected: 0,
  closed: 0,
  total: 0,
  recentSessions: [],
};

/**
 * Reads Mission Control session summary from the platform read model.
 */
export function getSessionWorkflowSummary(): SessionWorkflowSummary {
  const readModel = missionControlSummaryProjection.getReadModel();

  if (readModel.total === 0 && readModel.recentSessions.length === 0) {
    missionControlSummaryProjection.bootstrap();
    const bootstrapped = missionControlSummaryProjection.getReadModel();

    return {
      draft: bootstrapped.draft,
      submitted: bootstrapped.submitted,
      approved: bootstrapped.approved,
      rejected: bootstrapped.rejected,
      closed: bootstrapped.closed,
      total: bootstrapped.total,
      recentSessions: bootstrapped.recentSessions,
    };
  }

  return {
    draft: readModel.draft,
    submitted: readModel.submitted,
    approved: readModel.approved,
    rejected: readModel.rejected,
    closed: readModel.closed,
    total: readModel.total,
    recentSessions: readModel.recentSessions,
  };
}

export { EMPTY_SUMMARY };
