export type EngineeringSessionStatus =
  | "draft"
  | "submitted"
  | "approved"
  | "closed";

export type SessionTimelineEventType =
  | "draft-created"
  | "draft-saved"
  | "submitted"
  | "approved"
  | "rejected"
  | "closed";

export type AuditAction =
  | "create"
  | "save-draft"
  | "submit"
  | "approve"
  | "reject"
  | "close";

export type SessionUserRole = "operator" | "supervisor" | "engineer" | "system";

export type SessionTimelineEvent = {
  id: string;
  type: SessionTimelineEventType;
  label: string;
  timestamp: string;
  actor: string;
  role: SessionUserRole;
  detail?: string;
};

export type AuditTrailEntry = {
  id: string;
  user: string;
  role: SessionUserRole;
  action: AuditAction;
  timestamp: string;
  reason?: string;
};

export type SessionIssue = {
  id: string;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  status: "open" | "investigating" | "resolved";
};

export type SessionRecommendation = {
  id: string;
  title: string;
  priority: string;
  owner: string;
};

export type SessionEvidence = {
  id: string;
  title: string;
  source: string;
  capturedAt: string;
};

export type SessionAction = {
  id: string;
  title: string;
  owner: string;
  window: string;
  status: "pending" | "in-progress" | "complete";
};

export type SessionLogsheetRef = {
  templateId: string;
  values: Record<string, string | number | boolean | null>;
  lastSavedAt?: string;
};

export type SessionContent = {
  logsheet: SessionLogsheetRef | null;
  issues: SessionIssue[];
  recommendations: SessionRecommendation[];
  evidence: SessionEvidence[];
  timeline: SessionTimelineEvent[];
  actions: SessionAction[];
  supervisorNotes: string;
  engineerNotes: string;
  attachments: { id: string; name: string; placeholder: true }[];
  knowledgeReferences: { id: string; title: string; placeholder: true }[];
};

export type EngineeringSession = {
  id: string;
  plant: string;
  area: string;
  boiler: string;
  boilerId: string;
  shift: string;
  operator: string;
  supervisor: string;
  plantId?: string;
  areaId?: string;
  shiftId?: string;
  logsheetId?: string;
  templateId?: string;
  status: EngineeringSessionStatus;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
  submittedAt?: string;
  approvedAt?: string;
  closedAt?: string;
  content: SessionContent;
  auditTrail: AuditTrailEntry[];
};

export type CreateSessionInput = {
  plant: string;
  area: string;
  boiler: string;
  boilerId: string;
  shift: string;
  operator: string;
  supervisor: string;
  plantId?: string;
  areaId?: string;
  shiftId?: string;
  logsheetId?: string;
  templateId?: string;
};

export type SaveDraftInput = {
  sessionId: string;
  logsheetValues: Record<string, string | number | boolean | null>;
  operatorNotes?: string;
  actor: string;
  role: SessionUserRole;
};

export type SubmitLogsheetInput = {
  sessionId: string;
  logsheetValues: Record<string, string | number | boolean | null>;
  actor: string;
  role: SessionUserRole;
};

export type ApprovalInput = {
  sessionId: string;
  actor: string;
  role: SessionUserRole;
  reason?: string;
};

export type RejectInput = {
  sessionId: string;
  actor: string;
  role: SessionUserRole;
  reason: string;
};

export type CloseSessionInput = {
  sessionId: string;
  actor: string;
  role: SessionUserRole;
  reason?: string;
};

export type SessionListFilter = {
  status?: EngineeringSessionStatus | "all";
  boilerId?: string;
  shift?: string;
  query?: string;
};

export type SessionListSort = "updated-desc" | "updated-asc" | "created-desc" | "status";

export type ApplicationResult<T> = {
  success: boolean;
  data?: T;
  message: string;
};

export type SessionHistoryResult = {
  sessions: EngineeringSession[];
  total: number;
};

export type RecentActivityItem = {
  sessionId: string;
  boiler: string;
  event: string;
  timestamp: string;
  actor: string;
};
