"use client";

import { useCallback, useEffect, useState } from "react";

import { approveSession } from "@/features/engineering-session/application/approve-session";
import { closeSession } from "@/features/engineering-session/application/close-session";
import { createSession } from "@/features/engineering-session/application/create-session";
import { loadCurrentSession, loadSession } from "@/features/engineering-session/application/load-session";
import { loadHistory } from "@/features/engineering-session/application/load-history";
import { rejectSession } from "@/features/engineering-session/application/reject-session";
import { saveDraft } from "@/features/engineering-session/application/save-draft";
import { submitLogsheet } from "@/features/engineering-session/application/submit-logsheet";
import {
  DEMO_OPERATOR,
  DEMO_SUPERVISOR,
} from "@/features/engineering-session/constants/session-config";
import type {
  EngineeringSession,
  EngineeringSessionStatus,
  SessionListSort,
} from "@/features/engineering-session/types";
import { DEMO_CURRENT_USER_ID } from "@/features/identity";
import { authenticationService } from "@/features/identity/services/authentication-service";

export function useEngineeringSession(initialSessionId: string = DEMO_CURRENT_USER_ID) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [session, setSession] = useState<EngineeringSession | null>(null);
  const [sessions, setSessions] = useState<EngineeringSession[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<EngineeringSessionStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState<SessionListSort>("updated-desc");
  const [refreshKey, setRefreshKey] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  const currentUserId =
    authenticationService.currentUser()?.id ?? initialSessionId ?? DEMO_CURRENT_USER_ID;

  const refreshSessions = useCallback(() => {
    const result = loadHistory(
      {
        status: statusFilter,
        query: searchQuery || undefined,
      },
      sort
    );
    setSessions(result.data?.sessions ?? []);
  }, [searchQuery, sort, statusFilter]);

  const refresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    const current = loadCurrentSession();
    if (current.data) {
      setSelectedId((prev) => prev ?? current.data!.id);
      setSession((prev) => prev ?? current.data!);
    }

    refreshSessions();
  }, [hydrated, refreshKey, refreshSessions]);

  const selectSession = useCallback((sessionId: string) => {
    setSelectedId(sessionId);
    const result = loadSession(sessionId);
    setSession(result.data ?? null);
    setMessage(result.message);
  }, []);

  const handleCreateSession = useCallback(() => {
    const result = createSession();
    if (result.success && result.data) {
      setSelectedId(result.data.id);
      setSession(result.data);
      refresh();
    }
    setMessage(result.message);
  }, [refresh]);

  const handleSaveDraft = useCallback(
    (values: Record<string, string | number | boolean | null>) => {
      if (!selectedId) return;
      const result = saveDraft({
        sessionId: selectedId,
        logsheetValues: values,
        actor: DEMO_OPERATOR,
        role: "operator",
        userId: currentUserId,
      });
      if (result.data) setSession(result.data);
      setMessage(result.message);
      refresh();
    },
    [currentUserId, refresh, selectedId]
  );

  const handleSubmit = useCallback(
    (values: Record<string, string | number | boolean | null>) => {
      if (!selectedId) return;
      const result = submitLogsheet({
        sessionId: selectedId,
        logsheetValues: values,
        actor: DEMO_OPERATOR,
        role: "operator",
        userId: currentUserId,
      });
      if (result.data) setSession(result.data);
      setMessage(result.message);
      refresh();
    },
    [currentUserId, refresh, selectedId]
  );

  const handleApprove = useCallback(
    (reason?: string) => {
      if (!selectedId) return;
      const result = approveSession({
        sessionId: selectedId,
        actor: DEMO_SUPERVISOR,
        role: "supervisor",
        reason,
        userId: currentUserId,
      });
      if (result.data) setSession(result.data);
      setMessage(result.message);
      refresh();
    },
    [currentUserId, refresh, selectedId]
  );

  const handleReject = useCallback(
    (reason: string) => {
      if (!selectedId) return;
      const result = rejectSession({
        sessionId: selectedId,
        actor: DEMO_SUPERVISOR,
        role: "supervisor",
        reason,
        userId: currentUserId,
      });
      if (result.data) setSession(result.data);
      setMessage(result.message);
      refresh();
    },
    [currentUserId, refresh, selectedId]
  );

  const handleClose = useCallback(
    (reason?: string) => {
      if (!selectedId) return;
      const result = closeSession({
        sessionId: selectedId,
        actor: DEMO_SUPERVISOR,
        role: "supervisor",
        reason,
        userId: currentUserId,
      });
      if (result.data) setSession(result.data);
      setMessage(result.message);
      refresh();
    },
    [currentUserId, refresh, selectedId]
  );

  return {
    session,
    sessions,
    selectedId,
    message,
    statusFilter,
    searchQuery,
    sort,
    hydrated,
    currentUserId,
    selectSession,
    handleCreateSession,
    handleSaveDraft,
    handleSubmit,
    handleApprove,
    handleReject,
    handleClose,
    setStatusFilter,
    setSearchQuery,
    setSort,
    refresh,
  };
}
