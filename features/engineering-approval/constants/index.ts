import type { ApprovalStatus, RejectionCategory } from "@/features/engineering-approval/types";

export const APPROVAL_STORAGE_KEY = "bupms-engineering-approval-v1";

export const APPROVAL_ROUTES = {
  hub: "/approvals",
  detail: (approvalId: string) => `/approvals?id=${approvalId}`,
} as const;

export const APPROVAL_PERMISSIONS = {
  read: "approval.read",
  review: "approval.review",
  approve: "approval.approve",
  manage: "approval.manage",
} as const;

export const APPROVAL_STATUS_LABELS: Record<ApprovalStatus, string> = {
  "pending-review": "Pending Review",
  "under-review": "Under Review",
  approved: "Approved",
  "approved-with-notes": "Approved With Notes",
  rejected: "Rejected",
  "needs-revision": "Needs Revision",
  archived: "Archived",
};

export const APPROVAL_STATUS_COLORS: Record<ApprovalStatus, string> = {
  "pending-review": "bg-amber-100 text-amber-800 border-amber-200",
  "under-review": "bg-blue-100 text-blue-800 border-blue-200",
  approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
  "approved-with-notes": "bg-teal-100 text-teal-800 border-teal-200",
  rejected: "bg-rose-100 text-rose-800 border-rose-200",
  "needs-revision": "bg-orange-100 text-orange-800 border-orange-200",
  archived: "bg-slate-100 text-slate-600 border-slate-200",
};

export const REJECTION_CATEGORY_LABELS: Record<RejectionCategory, string> = {
  "incomplete-data": "Incomplete Data",
  "safety-concern": "Safety Concern",
  "quality-issue": "Quality Issue",
  "missing-observations": "Missing Observations",
  "pipeline-failure": "Pipeline Failure",
  other: "Other",
};

export const TERMINAL_STATUSES: ApprovalStatus[] = [
  "approved",
  "approved-with-notes",
  "archived",
];

export const REVIEWABLE_STATUSES: ApprovalStatus[] = [
  "pending-review",
  "under-review",
  "needs-revision",
];
