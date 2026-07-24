"use client";

import { memo } from "react";

import { SessionStatusBadge } from "@/features/engineering-session/components/session-status-badge";
import type {
  EngineeringSession,
  EngineeringSessionStatus,
  SessionListSort,
} from "@/features/engineering-session/types";
import { formatTimestamp } from "@/features/digital-logsheet/utils/field-utils";
import { cn } from "@/lib/utils";

type SessionListProps = {
  sessions: EngineeringSession[];
  selectedId: string | null;
  statusFilter: EngineeringSessionStatus | "all";
  searchQuery: string;
  sort: SessionListSort;
  onSelect: (sessionId: string) => void;
  onStatusFilter: (status: EngineeringSessionStatus | "all") => void;
  onSearch: (query: string) => void;
  onSort: (sort: SessionListSort) => void;
};

const STATUS_FILTERS: Array<EngineeringSessionStatus | "all"> = [
  "all",
  "draft",
  "submitted",
  "approved",
  "closed",
];

function SessionListInner({
  sessions,
  selectedId,
  statusFilter,
  searchQuery,
  sort,
  onSelect,
  onStatusFilter,
  onSearch,
  onSort,
}: SessionListProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          placeholder="Search sessions…"
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          className="h-10 flex-1 rounded-lg border border-border/70 bg-white px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-label="Search sessions"
        />
        <select
          value={sort}
          onChange={(e) => onSort(e.target.value as SessionListSort)}
          className="h-10 rounded-lg border border-border/70 bg-white px-3 text-sm"
          aria-label="Sort sessions"
        >
          <option value="updated-desc">Updated (newest)</option>
          <option value="updated-asc">Updated (oldest)</option>
          <option value="created-desc">Created (newest)</option>
          <option value="status">Status</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => onStatusFilter(status)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium capitalize transition-colors",
              statusFilter === status
                ? "border-primary bg-primary/10 text-primary"
                : "border-border/70 text-muted-foreground hover:bg-muted/30"
            )}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {sessions.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No sessions match your filters.
          </p>
        ) : (
          sessions.map((session) => (
            <button
              key={session.id}
              type="button"
              onClick={() => onSelect(session.id)}
              className={cn(
                "w-full rounded-xl border border-border/70 bg-white p-4 text-left transition-colors hover:bg-muted/20",
                selectedId === session.id && "ring-2 ring-primary/30"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">{session.boiler}</p>
                  <p className="text-xs text-muted-foreground">{session.id}</p>
                </div>
                <SessionStatusBadge status={session.status} />
              </div>
              <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span>{session.shift}</span>
                <span>{session.operator}</span>
                <span>{formatTimestamp(session.updatedAt)}</span>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

export const SessionList = memo(SessionListInner);
