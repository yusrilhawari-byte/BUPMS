"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { REJECTION_CATEGORY_LABELS } from "@/features/engineering-approval/constants";
import type {
  EngineeringApprovalReport,
  RejectionCategory,
  RejectionPriority,
} from "@/features/engineering-approval/types";
import { cn } from "@/lib/utils";

type ApprovalDecisionCardProps = {
  approval: EngineeringApprovalReport;
  canReview: boolean;
  onStartReview: () => void;
  onApprove: (notes?: string) => void;
  onApproveWithNotes: (notes: string) => void;
  onReject: (payload: {
    reason: string;
    category: RejectionCategory;
    priority: RejectionPriority;
    comment: string;
    revisionInstructions: string;
  }) => void;
  onArchive: () => void;
};

export function ApprovalDecisionCard({
  approval,
  canReview,
  onStartReview,
  onApprove,
  onApproveWithNotes,
  onReject,
  onArchive,
}: ApprovalDecisionCardProps) {
  const [notes, setNotes] = useState("");
  const [reason, setReason] = useState("");
  const [category, setCategory] = useState<RejectionCategory>("incomplete-data");
  const [priority, setPriority] = useState<RejectionPriority>("MEDIUM");
  const [comment, setComment] = useState("");
  const [revisionInstructions, setRevisionInstructions] = useState("");
  const [showRejectForm, setShowRejectForm] = useState(false);

  const isReviewable = ["pending-review", "needs-revision"].includes(approval.approvalStatus);
  const isUnderReview = approval.approvalStatus === "under-review";
  const canDecide = canReview && (isUnderReview || approval.approvalStatus === "pending-review");
  const canArchive = ["approved", "approved-with-notes", "needs-revision"].includes(
    approval.approvalStatus
  );

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Supervisor Decision</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isReviewable && canReview ? (
          <Button variant="outline" onClick={onStartReview} disabled={isUnderReview}>
            {isUnderReview ? "Review in progress" : "Start Review"}
          </Button>
        ) : null}

        {canDecide ? (
          <>
            <div className="space-y-2">
              <Label htmlFor="approval-notes">Approval Notes (optional)</Label>
              <textarea
                id="approval-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Supervisor notes for approval…"
                rows={3}
                className={cn(
                  "flex min-h-[80px] w-full rounded-lg border border-input bg-white px-3 py-2 text-sm",
                  "placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                )}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => onApprove(notes || undefined)}>Approve</Button>
              <Button
                variant="secondary"
                onClick={() => onApproveWithNotes(notes)}
                disabled={!notes.trim()}
              >
                Approve With Notes
              </Button>
              <Button variant="destructive" onClick={() => setShowRejectForm((v) => !v)}>
                Reject
              </Button>
            </div>
          </>
        ) : null}

        {showRejectForm && canDecide ? (
          <div className="space-y-3 rounded-lg border border-rose-200 bg-rose-50/50 p-3">
            <div className="space-y-2">
              <Label htmlFor="reject-reason">Reason</Label>
              <Input
                id="reject-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Reason for rejection"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="reject-category">Category</Label>
                <select
                  id="reject-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as RejectionCategory)}
                  className="flex h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
                >
                  {Object.entries(REJECTION_CATEGORY_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reject-priority">Priority</Label>
                <select
                  id="reject-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as RejectionPriority)}
                  className="flex h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="CRITICAL">Critical</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reject-comment">Comment</Label>
              <textarea
                id="reject-comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={2}
                className="flex min-h-[60px] w-full rounded-lg border border-input bg-white px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="revision-instructions">Revision Instructions</Label>
              <textarea
                id="revision-instructions"
                value={revisionInstructions}
                onChange={(e) => setRevisionInstructions(e.target.value)}
                rows={3}
                placeholder="Instructions for operator revision…"
                className="flex min-h-[80px] w-full rounded-lg border border-input bg-white px-3 py-2 text-sm"
              />
            </div>
            <Button
              variant="destructive"
              disabled={
                !reason.trim() || !comment.trim() || !revisionInstructions.trim()
              }
              onClick={() =>
                onReject({ reason, category, priority, comment, revisionInstructions })
              }
            >
              Submit Rejection
            </Button>
          </div>
        ) : null}

        {canArchive && canReview ? (
          <Button variant="outline" onClick={onArchive}>
            Archive Approval
          </Button>
        ) : null}

        {!canReview ? (
          <p className="text-sm text-muted-foreground">
            You do not have permission to review or approve shift reports.
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
