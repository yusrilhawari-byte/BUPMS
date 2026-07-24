/**
 * Audit trail type definitions.
 * Prepares interfaces for user action logging.
 * No implementation yet.
 */

export type AuditModule =
  | "mission-control"
  | "boiler"
  | "water-treatment"
  | "combustion"
  | "energy"
  | "reports"
  | "jarvis"
  | "settings"
  | "auth";

export type AuditActionType =
  | "create"
  | "update"
  | "delete"
  | "acknowledge"
  | "export"
  | "login"
  | "logout"
  | "configure";

export type IAuditEntry = {
  id: string;
  userId: string;
  userName: string;
  action: AuditActionType;
  module: AuditModule;
  timestamp: string;
  entityType: string;
  entityId: string;
  oldValue: Record<string, unknown> | null;
  newValue: Record<string, unknown> | null;
  reason: string | null;
  /** Client metadata for traceability */
  metadata: {
    userAgent?: string;
    ipAddress?: string;
    sessionId?: string;
  };
};

export type IAuditQuery = {
  module?: AuditModule;
  userId?: string;
  action?: AuditActionType;
  from?: string;
  to?: string;
  entityId?: string;
};

export type IAuditLog = {
  entries: IAuditEntry[];
  total: number;
  page: number;
  pageSize: number;
};
