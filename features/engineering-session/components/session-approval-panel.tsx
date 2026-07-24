"use client";

import { memo, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { EngineeringSession } from "@/features/engineering-session/types";
import {
  canCloseSession,
  canSubmitSession,
  isSessionLocked,
} from "@/features/engineering-session/utils/session-utils";

type SessionApprovalPanelProps = {
  session: EngineeringSession;
  currentUserId: string;
  canSubmit: boolean;
  canApprove: boolean;
  canReject: boolean;
  canClose: boolean;
  onSubmit: () => void;
  onApprove: (reason?: string) => void;
  onReject: (reason: string) => void;
  onClose: (reason?: string) => void;
};

function SessionApprovalPanelInner({
  session,
  canSubmit,
  canApprove,
  canReject,
  canClose,
  onSubmit,
  onApprove,
  onReject,
  onClose,
}: SessionApprovalPanelProps) {
  const [rejectReason, setRejectReason] = useState("");
  const [approveNote, setApproveNote] = useState("");

  const showSubmit = useMemo(
    () => canSubmit && canSubmitSession(session),
    [canSubmit, session]
  );

  return (
    <div className="space-y-4 rounded-xl border border-border/70 bg-white p-5 shadow-sm">
      <h3 className="text-base font-semibold">Approval Workflow</h3>

      {showSubmit ? (
        <Button className="w-full" onClick={onSubmit}>
          Submit Session
        </Button>
      ) : null}

      {canApprove && session.status === "submitted" ? (
        <div className="space-y-2">
          <Input
            placeholder="Supervisor approval note (optional)"
            value={approveNote}
            onChange={(e) => setApproveNote(e.target.value)}
          />
          <div className="flex gap-2">
            <Button className="flex-1" onClick={() => onApprove(approveNote || undefined)}>
              Approve
            </Button>
            {canReject ? (
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => onReject(rejectReason)}
                disabled={!rejectReason.trim()}
              >
                Reject
              </Button>
            ) : null}
          </div>
          {canReject ? (
            <Input
              placeholder="Rejection reason (required to reject)"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
            />
          ) : null}
        </div>
      ) : null}

      {canClose && canCloseSession(session) ? (
        <Button variant="outline" className="w-full" onClick={() => onClose()}>
          Close Session
        </Button>
      ) : null}

      {isSessionLocked(session) && session.status === "approved" ? (
        <p className="text-sm text-emerald-700">Session locked — approved for engineering consumption.</p>
      ) : null}

      {session.status === "closed" ? (
        <p className="text-sm text-muted-foreground">Session archived and closed.</p>
      ) : null}

      {session.rejectionReason ? (
        <p className="text-sm text-amber-700">Rejected: {session.rejectionReason}</p>
      ) : null}
    </div>
  );
}

export const SessionApprovalPanel = memo(SessionApprovalPanelInner);
