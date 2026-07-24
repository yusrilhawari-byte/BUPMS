// Components
export {
  ApprovalDashboard,
  ApprovalCard,
  ApprovalTimeline,
  ApprovalChecklist,
  ApprovalHistory,
  ApprovalStatusBadge,
  ApprovalDecisionCard,
  RevisionCard,
  AuditTrailCard,
  SignatureCard,
  NotificationCard,
} from "./components";

// Pages
export { ApprovalDashboardPage } from "./pages/approval-dashboard-page";

// Services — Public API
export { engineeringApprovalService } from "./services";

// Hooks
export {
  useEngineeringApproval,
  useEngineeringApprovalById,
  useEngineeringApprovalByReport,
} from "./hooks";

// Builders
export {
  buildEngineeringApprovalReport,
  applyApprovalSignatures,
} from "./builders/approval.builder";
export { buildReviewChecklist, isChecklistComplete } from "./builders/checklist.builder";

// Bridges
export { triggerApprovalFromShiftReport } from "./bridges/shift-report-bridge";

// Audit & Notifications
export { createAuditEntry, createHistoryEntry } from "./audit/audit-recorder";
export { createNotificationEvent } from "./notifications/notification-events";

// Timeline
export { buildApprovalTimeline } from "./timeline/approval-timeline.builder";

// Constants & Types
export * from "./constants";
export * from "./types";

// Utils
export * from "./utils";

// Validators
export { validateApproveInput, validateRejectInput } from "./validators";
