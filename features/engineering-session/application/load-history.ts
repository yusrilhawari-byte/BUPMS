import { historyService } from "@/features/engineering-session/services/history-service";
import type {
  ApplicationResult,
  SessionHistoryResult,
  SessionListFilter,
  SessionListSort,
} from "@/features/engineering-session/types";

export function loadHistory(
  filter?: SessionListFilter,
  sort: SessionListSort = "updated-desc"
): ApplicationResult<SessionHistoryResult> {
  const result = historyService.loadHistory(filter, sort);

  return {
    success: true,
    data: result,
    message: `${result.total} session(s) loaded.`,
  };
}

export function loadRecentActivity(limit = 10) {
  return historyService.getRecentActivity(limit);
}
