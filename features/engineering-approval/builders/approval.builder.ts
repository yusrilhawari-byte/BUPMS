import {
  buildReviewChecklist,
  isChecklistComplete,
} from "@/features/engineering-approval/builders/checklist.builder";
import {
  createAuditEntry,
  createHistoryEntry,
} from "@/features/engineering-approval/audit/audit-recorder";
import { createNotificationEvent } from "@/features/engineering-approval/notifications/notification-events";
import type {
  CreateApprovalInput,
  EngineeringApprovalReport,
} from "@/features/engineering-approval/types";
import { generateDigitalApprovalId, nowIso } from "@/features/engineering-approval/utils";
import { generateId } from "@/lib/core/utils/id";

export function buildEngineeringApprovalReport(
  input: CreateApprovalInput
): EngineeringApprovalReport {
  const { shiftReport } = input;
  const approvalId = generateId("approval");
  const timestamp = nowIso();
  const checklist = buildReviewChecklist(shiftReport);

  const operatorHistory = createHistoryEntry({
    stage: "Operator Submission",
    actor: shiftReport.operator,
    role: "operator",
    action: "Submitted shift report for review",
    comment: null,
  });

  const audit = createAuditEntry({
    userId: shiftReport.operatorId,
    userName: shiftReport.operator,
    role: "operator",
    action: "create-approval",
    previousStatus: "pending-review",
    currentStatus: "pending-review",
    comment: "Shift report submitted for supervisor review",
  });

  const notification = createNotificationEvent({
    type: "pending-review",
    approvalId,
    reportId: shiftReport.reportId,
    message: `Shift report for ${shiftReport.shiftLabel} on ${shiftReport.shiftDate} pending supervisor review.`,
  });

  return {
    id: approvalId,
    approvalId,
    reportId: shiftReport.reportId,
    shiftReportSnapshot: { ...shiftReport },
    approvalStatus: "pending-review",
    reviewStartedAt: null,
    reviewCompletedAt: null,
    approvedAt: null,
    reviewDurationMs: 0,
    reviewer: null,
    reviewerId: null,
    reviewRole: null,
    approvalLevel: "supervisor",
    decision: null,
    notes: null,
    revisionInstructions: null,
    rejection: null,
    checklist,
    checklistComplete: isChecklistComplete(checklist),
    approvalHistory: [operatorHistory],
    auditTrail: [audit],
    signatures: {
      operatorSignature: shiftReport.operator,
      supervisorSignature: null,
      engineeringSignature: null,
      approvedTimestamp: null,
      digitalApprovalId: null,
    },
    notifications: [notification],
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function applyApprovalSignatures(
  approval: EngineeringApprovalReport,
  reviewerName: string,
  withNotes: boolean
): EngineeringApprovalReport["signatures"] {
  const approvedAt = nowIso();
  return {
    ...approval.signatures,
    supervisorSignature: reviewerName,
    approvedTimestamp: approvedAt,
    digitalApprovalId: generateDigitalApprovalId(),
  };
}
