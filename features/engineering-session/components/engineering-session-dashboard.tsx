"use client";

import { Plus } from "lucide-react";
import { useMemo } from "react";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/section-card";
import { SessionActivityFeed } from "@/features/engineering-session/components/session-activity-feed";
import { SessionApprovalPanel } from "@/features/engineering-session/components/session-approval-panel";
import { SessionApprovalProgress } from "@/features/engineering-session/components/session-approval-progress";
import { SessionList } from "@/features/engineering-session/components/session-list";
import { SessionStatusBadge } from "@/features/engineering-session/components/session-status-badge";
import { SessionTimeline } from "@/features/engineering-session/components/session-timeline";
import { useEngineeringSession } from "@/features/engineering-session/hooks/use-engineering-session";
import { formatTimestamp } from "@/features/digital-logsheet/utils/field-utils";
import { getSessionAuditTrailFromPlatform } from "@/features/platform-integration/application/session-timeline-integration";
import { sessionAuthorizationService } from "@/features/platform-integration/services/session-authorization.service";

export function EngineeringSessionDashboard() {
  const {
    session,
    sessions,
    selectedId,
    message,
    statusFilter,
    searchQuery,
    sort,
    currentUserId,
    selectSession,
    handleCreateSession,
    handleSubmit,
    handleApprove,
    handleReject,
    handleClose,
    setStatusFilter,
    setSearchQuery,
    setSort,
  } = useEngineeringSession();

  const permissions = useMemo(
    () => ({
      canSubmit: sessionAuthorizationService.canSubmit(currentUserId),
      canApprove: sessionAuthorizationService.canApprove(currentUserId),
      canReject: sessionAuthorizationService.canReject(currentUserId),
      canClose: sessionAuthorizationService.canClose(currentUserId),
    }),
    [currentUserId]
  );

  const auditTrail = useMemo(
    () => (session ? getSessionAuditTrailFromPlatform(session.id) : []),
    [session]
  );

  return (
    <div className="flex min-h-svh bg-[oklch(0.985_0.004_250)]">
      <AppSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-border/70 bg-white px-4 py-5 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-primary uppercase">
                Engineering Session
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                Session Management
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                Engineering Session is the parent workflow object for logsheets,
                issues, evidence, approvals, and actions.
              </p>
            </div>
            <Button onClick={handleCreateSession}>
              <Plus />
              New Session
            </Button>
          </div>
        </header>

        {message ? (
          <div
            className="border-b border-border/70 bg-muted/20 px-4 py-2 text-sm sm:px-6"
            role="status"
          >
            {message}
          </div>
        ) : null}

        <main className="flex-1 px-4 py-6 sm:px-6">
          <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[360px_1fr]">
            <SectionCard title="Session List" description="Search, filter, and sort sessions.">
              <SessionList
                sessions={sessions}
                selectedId={selectedId}
                statusFilter={statusFilter}
                searchQuery={searchQuery}
                sort={sort}
                onSelect={selectSession}
                onStatusFilter={setStatusFilter}
                onSearch={setSearchQuery}
                onSort={setSort}
              />
            </SectionCard>

            <div className="space-y-6">
              {session ? (
                <>
                  <SectionCard
                    title="Current Session"
                    description={session.id}
                    action={<SessionStatusBadge status={session.status} />}
                  >
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      <MetaField label="Plant" value={session.plant} />
                      <MetaField label="Area" value={session.area} />
                      <MetaField label="Boiler" value={session.boiler} />
                      <MetaField label="Shift" value={session.shift} />
                      <MetaField label="Operator" value={session.operator} />
                      <MetaField label="Supervisor" value={session.supervisor} />
                      <MetaField label="Created" value={formatTimestamp(session.createdAt)} />
                      <MetaField label="Updated" value={formatTimestamp(session.updatedAt)} />
                    </div>
                  </SectionCard>

                  <SectionCard title="Approval Progress">
                    <SessionApprovalProgress
                      status={session.status}
                      rejectionReason={session.rejectionReason}
                    />
                  </SectionCard>

                  <div className="grid gap-6 lg:grid-cols-2">
                    <SectionCard title="Session Timeline">
                      <SessionTimeline
                        sessionId={session.id}
                        fallbackEvents={session.content.timeline}
                      />
                    </SectionCard>

                    <SectionCard title="Recent Activity">
                      <SessionActivityFeed />
                    </SectionCard>
                  </div>

                  <SectionCard title="Session Content">
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <ContentCount label="Issues" count={session.content.issues.length} />
                      <ContentCount label="Recommendations" count={session.content.recommendations.length} />
                      <ContentCount label="Evidence" count={session.content.evidence.length} />
                      <ContentCount label="Actions" count={session.content.actions.length} />
                      <ContentCount label="Attachments" count={session.content.attachments.length} />
                      <ContentCount label="Knowledge Refs" count={session.content.knowledgeReferences.length} />
                      <ContentCount
                        label="Logsheet Fields"
                        count={Object.keys(session.content.logsheet?.values ?? {}).length}
                      />
                    </div>
                  </SectionCard>

                  <SessionApprovalPanel
                    session={session}
                    currentUserId={currentUserId}
                    canSubmit={permissions.canSubmit}
                    canApprove={permissions.canApprove}
                    canReject={permissions.canReject}
                    canClose={permissions.canClose}
                    onSubmit={() =>
                      handleSubmit(session.content.logsheet?.values ?? {})
                    }
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onClose={handleClose}
                  />

                  <SectionCard title="Audit Trail">
                    <ul className="space-y-2">
                      {(auditTrail.length > 0 ? auditTrail : session.auditTrail)
                        .slice()
                        .reverse()
                        .map((entry) => (
                          <li
                            key={entry.id}
                            className="rounded-lg border border-border/70 px-3 py-2 text-sm"
                          >
                            <span className="font-medium capitalize">{entry.action}</span>
                            {" — "}
                            {entry.user} ({entry.role}) ·{" "}
                            {formatTimestamp(entry.timestamp)}
                            {entry.reason ? (
                              <span className="text-muted-foreground"> — {entry.reason}</span>
                            ) : null}
                          </li>
                        ))}
                    </ul>
                  </SectionCard>
                </>
              ) : (
                <SectionCard title="No Session Selected">
                  <p className="text-sm text-muted-foreground">
                    Select a session from the list or create a new engineering session.
                  </p>
                </SectionCard>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function MetaField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border/70 bg-muted/10 px-3 py-2">
      <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  );
}

function ContentCount({ label, count }: { label: string; count: number }) {
  return (
    <div className="rounded-lg border border-border/70 px-3 py-2 text-center">
      <p className="text-2xl font-semibold">{count}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
