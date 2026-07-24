"use client";

import { useCallback, useState } from "react";

import { ApprovalCard } from "@/features/engineering-approval/components/approval-card";
import { ApprovalChecklist } from "@/features/engineering-approval/components/approval-checklist";
import { ApprovalDecisionCard } from "@/features/engineering-approval/components/approval-decision-card";
import { ApprovalHistory } from "@/features/engineering-approval/components/approval-history";
import { ApprovalStatusBadge } from "@/features/engineering-approval/components/approval-status-badge";
import { AuditTrailCard } from "@/features/engineering-approval/components/audit-trail-card";
import { NotificationCard } from "@/features/engineering-approval/components/notification-card";
import { RevisionCard } from "@/features/engineering-approval/components/revision-card";
import { SignatureCard } from "@/features/engineering-approval/components/signature-card";
import { engineeringApprovalService } from "@/features/engineering-approval/services";
import type {
  EngineeringApprovalReport,
  RejectionCategory,
  RejectionPriority,
} from "@/features/engineering-approval/types";
import { ShiftReportPreview } from "@/features/shift-report/components";

type ApprovalDashboardProps = {
  approvals: EngineeringApprovalReport[];
  selected: EngineeringApprovalReport | null;
  onSelect: (approval: EngineeringApprovalReport) => void;
  canReview: boolean;
  userId: string;
  userName: string;
  userRole: string;
  onRefresh: () => void;
};

export function ApprovalDashboard({
  approvals,
  selected,
  onSelect,
  canReview,
  userId,
  userName,
  userRole,
  onRefresh,
}: ApprovalDashboardProps) {
  const [error, setError] = useState<string | null>(null);

  const runAction = useCallback(
    (action: () => void) => {
      try {
        setError(null);
        action();
        onRefresh();
      } catch (e) {
        setError(e instanceof Error ? e.message : "Action failed.");
      }
    },
    [onRefresh]
  );

  return (
    <div className="flex flex-col gap-6">
      {error ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      ) : null}

      {selected ? (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-medium">Approval Review</h2>
              <p className="text-sm text-muted-foreground">
                Report {selected.reportId} · Approval {selected.approvalId}
              </p>
            </div>
            <ApprovalStatusBadge status={selected.approvalStatus} />
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <ApprovalChecklist
              items={selected.checklist}
              complete={selected.checklistComplete}
            />
            <ApprovalDecisionCard
              approval={selected}
              canReview={canReview}
              onStartReview={() =>
                runAction(() =>
                  engineeringApprovalService.startReview({
                    approvalId: selected.approvalId,
                    reviewerId: userId,
                    reviewerName: userName,
                    reviewRole: userRole,
                  })
                )
              }
              onApprove={(notes) =>
                runAction(() =>
                  engineeringApprovalService.approve({
                    approvalId: selected.approvalId,
                    reviewerId: userId,
                    reviewerName: userName,
                    reviewRole: userRole,
                    notes,
                  })
                )
              }
              onApproveWithNotes={(notes) =>
                runAction(() =>
                  engineeringApprovalService.approveWithNotes({
                    approvalId: selected.approvalId,
                    reviewerId: userId,
                    reviewerName: userName,
                    reviewRole: userRole,
                    notes,
                  })
                )
              }
              onReject={(payload) =>
                runAction(() =>
                  engineeringApprovalService.reject({
                    approvalId: selected.approvalId,
                    reviewerId: userId,
                    reviewerName: userName,
                    reviewRole: userRole,
                    ...payload,
                  })
                )
              }
              onArchive={() =>
                runAction(() =>
                  engineeringApprovalService.archive(
                    selected.approvalId,
                    userId,
                    userName,
                    userRole
                  )
                )
              }
            />
          </div>

          <RevisionCard approval={selected} />
          <ShiftReportPreview report={selected.shiftReportSnapshot} canApprove={false} />
          <div className="grid gap-4 xl:grid-cols-2">
            <ApprovalHistory history={selected.approvalHistory} />
            <SignatureCard signatures={selected.signatures} />
          </div>
          <div className="grid gap-4 xl:grid-cols-2">
            <AuditTrailCard entries={selected.auditTrail} />
            <NotificationCard notifications={selected.notifications} />
          </div>
        </section>
      ) : (
        <p className="text-sm text-muted-foreground">
          Select a pending approval to begin supervisor review.
        </p>
      )}

      <section className="space-y-3">
        <h3 className="text-sm font-medium">Approval Queue</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {approvals.slice(0, 12).map((approval) => (
            <ApprovalCard
              key={approval.approvalId}
              approval={approval}
              selected={selected?.approvalId === approval.approvalId}
              onSelect={onSelect}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
