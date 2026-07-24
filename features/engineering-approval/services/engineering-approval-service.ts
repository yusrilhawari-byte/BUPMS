import {
  applyApprovalSignatures,
  buildEngineeringApprovalReport,
} from "@/features/engineering-approval/builders/approval.builder";
import {
  createAuditEntry,
  createHistoryEntry,
} from "@/features/engineering-approval/audit/audit-recorder";
import { createNotificationEvent } from "@/features/engineering-approval/notifications/notification-events";
import { getApprovalStore } from "@/features/engineering-approval/repositories";
import { buildApprovalTimeline } from "@/features/engineering-approval/timeline/approval-timeline.builder";
import type {
  ApprovalQuery,
  ApproveInput,
  AuditTrailEntry,
  CreateApprovalInput,
  EngineeringApprovalReport,
  RejectInput,
  StartReviewInput,
} from "@/features/engineering-approval/types";
import { durationMs, generateSessionId, nowIso } from "@/features/engineering-approval/utils";
import { validateApproveInput, validateRejectInput } from "@/features/engineering-approval/validators";
import { engineeringShiftReportService } from "@/features/shift-report/services";

class EngineeringApprovalService {
  private get repository() {
    return getApprovalStore().approvals;
  }

  private persist() {
    getApprovalStore().persist();
  }

  createApproval(input: CreateApprovalInput): EngineeringApprovalReport {
    const existing = this.findByReport(input.shiftReport.reportId);
    if (existing) return existing;

    const approval = buildEngineeringApprovalReport(input);
    this.repository.create(approval);
    this.persist();
    return approval;
  }

  createApprovalFromReportId(reportId: string): EngineeringApprovalReport | null {
    const shiftReport = engineeringShiftReportService.findReport(reportId);
    if (!shiftReport) return null;
    return this.createApproval({ shiftReport });
  }

  startReview(input: StartReviewInput): EngineeringApprovalReport {
    const approval = this.requireApproval(input.approvalId);
    if (!["pending-review", "needs-revision"].includes(approval.approvalStatus)) {
      throw new Error("Approval is not available for review.");
    }

    const updated = this.patchApproval(approval, {
      approvalStatus: "under-review",
      reviewStartedAt: approval.reviewStartedAt ?? nowIso(),
      reviewer: input.reviewerName,
      reviewerId: input.reviewerId,
      reviewRole: input.reviewRole,
      approvalHistory: [
        ...approval.approvalHistory,
        createHistoryEntry({
          stage: "Supervisor Review",
          actor: input.reviewerName,
          role: input.reviewRole,
          action: "Started review",
        }),
      ],
      auditTrail: [
        ...approval.auditTrail,
        createAuditEntry({
          userId: input.reviewerId,
          userName: input.reviewerName,
          role: input.reviewRole,
          action: "start-review",
          previousStatus: approval.approvalStatus,
          currentStatus: "under-review",
          sessionId: generateSessionId(),
        }),
      ],
    });

    return updated;
  }

  approve(input: ApproveInput): EngineeringApprovalReport {
    const validation = validateApproveInput(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const approval = this.requireApproval(input.approvalId);
    if (!["under-review", "pending-review"].includes(approval.approvalStatus)) {
      throw new Error("Approval cannot be approved in current status.");
    }

    const completedAt = nowIso();
    const signatures = applyApprovalSignatures(approval, input.reviewerName, false);

    return this.patchApproval(approval, {
      approvalStatus: "approved",
      decision: "approve",
      reviewCompletedAt: completedAt,
      approvedAt: completedAt,
      reviewDurationMs: durationMs(approval.reviewStartedAt, completedAt),
      reviewer: input.reviewerName,
      reviewerId: input.reviewerId,
      reviewRole: input.reviewRole,
      notes: input.notes ?? null,
      signatures,
      approvalHistory: [
        ...approval.approvalHistory,
        createHistoryEntry({
          stage: "Final Approval",
          actor: input.reviewerName,
          role: input.reviewRole,
          action: "Approved",
          comment: input.notes ?? null,
        }),
      ],
      auditTrail: [
        ...approval.auditTrail,
        createAuditEntry({
          userId: input.reviewerId,
          userName: input.reviewerName,
          role: input.reviewRole,
          action: "approve",
          previousStatus: approval.approvalStatus,
          currentStatus: "approved",
          comment: input.notes ?? null,
          sessionId: generateSessionId(),
        }),
      ],
      notifications: [
        ...approval.notifications,
        createNotificationEvent({
          type: "approved",
          approvalId: approval.approvalId,
          reportId: approval.reportId,
          message: `Shift report approved by ${input.reviewerName}.`,
        }),
      ],
    });
  }

  approveWithNotes(input: ApproveInput): EngineeringApprovalReport {
    if (!input.notes?.trim()) {
      throw new Error("Notes are required for approval with notes.");
    }

    const validation = validateApproveInput(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const approval = this.requireApproval(input.approvalId);
    if (!["under-review", "pending-review"].includes(approval.approvalStatus)) {
      throw new Error("Approval cannot be approved in current status.");
    }

    const completedAt = nowIso();
    const signatures = applyApprovalSignatures(approval, input.reviewerName, true);

    return this.patchApproval(approval, {
      approvalStatus: "approved-with-notes",
      decision: "approve-with-notes",
      reviewCompletedAt: completedAt,
      approvedAt: completedAt,
      reviewDurationMs: durationMs(approval.reviewStartedAt, completedAt),
      reviewer: input.reviewerName,
      reviewerId: input.reviewerId,
      reviewRole: input.reviewRole,
      notes: input.notes,
      signatures,
      approvalHistory: [
        ...approval.approvalHistory,
        createHistoryEntry({
          stage: "Final Approval",
          actor: input.reviewerName,
          role: input.reviewRole,
          action: "Approved with notes",
          comment: input.notes,
        }),
      ],
      auditTrail: [
        ...approval.auditTrail,
        createAuditEntry({
          userId: input.reviewerId,
          userName: input.reviewerName,
          role: input.reviewRole,
          action: "approve-with-notes",
          previousStatus: approval.approvalStatus,
          currentStatus: "approved-with-notes",
          comment: input.notes,
          sessionId: generateSessionId(),
        }),
      ],
      notifications: [
        ...approval.notifications,
        createNotificationEvent({
          type: "approved-with-notes",
          approvalId: approval.approvalId,
          reportId: approval.reportId,
          message: `Shift report approved with notes by ${input.reviewerName}.`,
        }),
      ],
    });
  }

  reject(input: RejectInput): EngineeringApprovalReport {
    const validation = validateRejectInput(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const approval = this.requireApproval(input.approvalId);
    const completedAt = nowIso();

    return this.patchApproval(approval, {
      approvalStatus: "needs-revision",
      decision: "reject",
      reviewCompletedAt: completedAt,
      reviewDurationMs: durationMs(approval.reviewStartedAt, completedAt),
      reviewer: input.reviewerName,
      reviewerId: input.reviewerId,
      reviewRole: input.reviewRole,
      revisionInstructions: input.revisionInstructions,
      rejection: {
        reason: input.reason,
        category: input.category,
        priority: input.priority,
        comment: input.comment,
        revisionInstructions: input.revisionInstructions,
      },
      approvalHistory: [
        ...approval.approvalHistory,
        createHistoryEntry({
          stage: "Supervisor Review",
          actor: input.reviewerName,
          role: input.reviewRole,
          action: "Rejected — needs revision",
          comment: input.comment,
        }),
      ],
      auditTrail: [
        ...approval.auditTrail,
        createAuditEntry({
          userId: input.reviewerId,
          userName: input.reviewerName,
          role: input.reviewRole,
          action: "reject",
          previousStatus: approval.approvalStatus,
          currentStatus: "needs-revision",
          comment: input.comment,
          sessionId: generateSessionId(),
        }),
      ],
      notifications: [
        ...approval.notifications,
        createNotificationEvent({
          type: "rejected",
          approvalId: approval.approvalId,
          reportId: approval.reportId,
          message: `Shift report rejected: ${input.reason}`,
        }),
      ],
    });
  }

  archive(approvalId: string, actorId: string, actorName: string, role: string): EngineeringApprovalReport {
    const approval = this.requireApproval(approvalId);
    if (!["approved", "approved-with-notes", "rejected", "needs-revision"].includes(approval.approvalStatus)) {
      throw new Error("Only closed approvals may be archived.");
    }

    return this.patchApproval(approval, {
      approvalStatus: "archived",
      decision: "archive",
      approvalHistory: [
        ...approval.approvalHistory,
        createHistoryEntry({
          stage: "Archive",
          actor: actorName,
          role,
          action: "Archived",
        }),
      ],
      auditTrail: [
        ...approval.auditTrail,
        createAuditEntry({
          userId: actorId,
          userName: actorName,
          role,
          action: "archive",
          previousStatus: approval.approvalStatus,
          currentStatus: "archived",
          sessionId: generateSessionId(),
        }),
      ],
      notifications: [
        ...approval.notifications,
        createNotificationEvent({
          type: "archived",
          approvalId: approval.approvalId,
          reportId: approval.reportId,
          message: `Approval archived for shift report ${approval.reportId}.`,
        }),
      ],
    });
  }

  findApproval(approvalId: string): EngineeringApprovalReport | null {
    return this.repository.findById(approvalId);
  }

  findByReport(reportId: string): EngineeringApprovalReport | null {
    return (
      this.repository.findAll().find((a) => a.reportId === reportId) ??
      null
    );
  }

  listPending(): EngineeringApprovalReport[] {
    return this.listApprovals({ status: "pending-review" }).concat(
      this.listApprovals({ status: "under-review" })
    );
  }

  listApproved(): EngineeringApprovalReport[] {
    return this.listApprovals({ status: "approved" }).concat(
      this.listApprovals({ status: "approved-with-notes" })
    );
  }

  listApprovals(query: ApprovalQuery = {}): EngineeringApprovalReport[] {
    let items = this.repository.findAll();

    if (query.reportId) items = items.filter((a) => a.reportId === query.reportId);
    if (query.reviewerId) items = items.filter((a) => a.reviewerId === query.reviewerId);
    if (query.plantId) {
      items = items.filter((a) => a.shiftReportSnapshot.plantId === query.plantId);
    }
    if (query.shiftDate) {
      items = items.filter((a) => a.shiftReportSnapshot.shiftDate === query.shiftDate);
    }
    if (query.status && query.status !== "all") {
      items = items.filter((a) => a.approvalStatus === query.status);
    }

    return items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getAuditTrail(approvalId: string): AuditTrailEntry[] {
    const approval = this.requireApproval(approvalId);
    return approval.auditTrail;
  }

  getTimeline(approvalId: string) {
    const approval = this.requireApproval(approvalId);
    return buildApprovalTimeline(approval.approvalHistory);
  }

  private patchApproval(
    approval: EngineeringApprovalReport,
    patch: Partial<EngineeringApprovalReport>
  ): EngineeringApprovalReport {
    const updated: EngineeringApprovalReport = {
      ...approval,
      ...patch,
      updatedAt: nowIso(),
    };
    this.repository.update(updated);
    this.persist();
    return updated;
  }

  private requireApproval(id: string): EngineeringApprovalReport {
    const approval = this.findApproval(id);
    if (!approval) throw new Error("Approval not found.");
    return approval;
  }
}

export const engineeringApprovalService = new EngineeringApprovalService();
