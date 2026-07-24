"use client";

import { useMemo } from "react";

import { engineeringApprovalService } from "@/features/engineering-approval/services";
import type { ApprovalQuery } from "@/features/engineering-approval/types";

export function useEngineeringApproval(query: ApprovalQuery = {}, refreshKey?: string | number) {
  const approvals = useMemo(
    () => engineeringApprovalService.listApprovals(query),
    [
      query.reportId,
      query.status,
      query.reviewerId,
      query.plantId,
      query.shiftDate,
      refreshKey,
    ]
  );

  const pending = useMemo(
    () => engineeringApprovalService.listPending(),
    [refreshKey]
  );

  const approved = useMemo(
    () => engineeringApprovalService.listApproved(),
    [refreshKey]
  );

  return { approvals, pending, approved };
}

export function useEngineeringApprovalById(approvalId: string | null, refreshKey?: string | number) {
  const approval = useMemo(() => {
    if (!approvalId) return null;
    return engineeringApprovalService.findApproval(approvalId);
  }, [approvalId, refreshKey]);

  return { approval };
}

export function useEngineeringApprovalByReport(reportId: string | null, refreshKey?: string | number) {
  const approval = useMemo(() => {
    if (!reportId) return null;
    return engineeringApprovalService.findByReport(reportId);
  }, [reportId, refreshKey]);

  return { approval };
}
