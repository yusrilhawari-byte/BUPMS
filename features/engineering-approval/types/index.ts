import type { EngineeringShiftReport } from "@/features/shift-report/types";

export type ApprovalStatus =
  | "pending-review"
  | "under-review"
  | "approved"
  | "approved-with-notes"
  | "rejected"
  | "needs-revision"
  | "archived";

export type ApprovalDecision = "approve" | "approve-with-notes" | "reject" | "archive" | null;

export type RejectionCategory =
  | "incomplete-data"
  | "safety-concern"
  | "quality-issue"
  | "missing-observations"
  | "pipeline-failure"
  | "other";

export type RejectionPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type ApprovalLevel = "supervisor" | "engineering-manager" | "final";

export type ReviewChecklistItem = {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
};

export type ApprovalHistoryEntry = {
  id: string;
  stage: string;
  actor: string;
  role: string;
  action: string;
  timestamp: string;
  comment: string | null;
};

export type AuditTrailEntry = {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  role: string;
  action: string;
  previousStatus: ApprovalStatus;
  currentStatus: ApprovalStatus;
  comment: string | null;
  sessionId: string | null;
  ipAddress: string | null;
};

export type ApprovalSignatures = {
  operatorSignature: string | null;
  supervisorSignature: string | null;
  engineeringSignature: string | null;
  approvedTimestamp: string | null;
  digitalApprovalId: string | null;
};

export type RejectionDetails = {
  reason: string;
  category: RejectionCategory;
  priority: RejectionPriority;
  comment: string;
  revisionInstructions: string;
};

export type ApprovalNotificationEvent = {
  id: string;
  type: "pending-review" | "approved" | "approved-with-notes" | "rejected" | "archived";
  approvalId: string;
  reportId: string;
  message: string;
  timestamp: string;
  read: boolean;
};

export type EngineeringApprovalReport = {
  id: string;
  approvalId: string;
  reportId: string;
  shiftReportSnapshot: EngineeringShiftReport;
  approvalStatus: ApprovalStatus;
  reviewStartedAt: string | null;
  reviewCompletedAt: string | null;
  approvedAt: string | null;
  reviewDurationMs: number;
  reviewer: string | null;
  reviewerId: string | null;
  reviewRole: string | null;
  approvalLevel: ApprovalLevel;
  decision: ApprovalDecision;
  notes: string | null;
  revisionInstructions: string | null;
  rejection: RejectionDetails | null;
  checklist: ReviewChecklistItem[];
  checklistComplete: boolean;
  approvalHistory: ApprovalHistoryEntry[];
  auditTrail: AuditTrailEntry[];
  signatures: ApprovalSignatures;
  notifications: ApprovalNotificationEvent[];
  createdAt: string;
  updatedAt: string;
};

export type CreateApprovalInput = {
  shiftReport: EngineeringShiftReport;
};

export type StartReviewInput = {
  approvalId: string;
  reviewerId: string;
  reviewerName: string;
  reviewRole: string;
};

export type ApproveInput = {
  approvalId: string;
  reviewerId: string;
  reviewerName: string;
  reviewRole: string;
  notes?: string;
};

export type RejectInput = {
  approvalId: string;
  reviewerId: string;
  reviewerName: string;
  reviewRole: string;
  reason: string;
  category: RejectionCategory;
  priority: RejectionPriority;
  comment: string;
  revisionInstructions: string;
};

export type ApprovalQuery = {
  reportId?: string;
  status?: ApprovalStatus | "all";
  reviewerId?: string;
  plantId?: string;
  shiftDate?: string;
};

export type ApprovalStoreSnapshot = {
  approvals: EngineeringApprovalReport[];
};
