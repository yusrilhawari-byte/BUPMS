"use client";

import { memo } from "react";

import { APPROVAL_PROGRESS_STEPS } from "@/features/engineering-session/constants/session-config";
import type { EngineeringSessionStatus } from "@/features/engineering-session/types";
import { getApprovalStepIndex } from "@/features/engineering-session/utils/session-utils";
import { cn } from "@/lib/utils";

type SessionApprovalProgressProps = {
  status: EngineeringSessionStatus;
  rejectionReason?: string;
};

function SessionApprovalProgressInner({
  status,
  rejectionReason,
}: SessionApprovalProgressProps) {
  const activeIndex = getApprovalStepIndex(status);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {APPROVAL_PROGRESS_STEPS.map((step, index) => (
          <div key={step.id} className="flex items-center gap-2">
            <div
              className={cn(
                "flex size-7 items-center justify-center rounded-full text-xs font-semibold",
                index <= activeIndex
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {index + 1}
            </div>
            <span
              className={cn(
                "text-sm",
                index <= activeIndex ? "font-medium" : "text-muted-foreground"
              )}
            >
              {step.label}
            </span>
            {index < APPROVAL_PROGRESS_STEPS.length - 1 ? (
              <span className="mx-1 text-muted-foreground">→</span>
            ) : null}
          </div>
        ))}
      </div>
      {rejectionReason ? (
        <p className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-sm text-amber-800">
          Rejection: {rejectionReason}
        </p>
      ) : null}
    </div>
  );
}

export const SessionApprovalProgress = memo(SessionApprovalProgressInner);
