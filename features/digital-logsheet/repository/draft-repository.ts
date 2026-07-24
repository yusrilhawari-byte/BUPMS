import {
  LOGSHEET_STORAGE_KEY_PREFIX,
} from "@/features/digital-logsheet/constants/logsheet-config";
import type { LogsheetDraft, LogsheetValues } from "@/features/digital-logsheet/types";

const memoryStore = new Map<string, LogsheetDraft>();

function storageKey(templateId: string): string {
  return `${LOGSHEET_STORAGE_KEY_PREFIX}:${templateId}`;
}

function readFromStorage(templateId: string): LogsheetDraft | null {
  if (typeof window === "undefined") return memoryStore.get(templateId) ?? null;

  try {
    const raw = window.localStorage.getItem(storageKey(templateId));
    if (!raw) return memoryStore.get(templateId) ?? null;
    return JSON.parse(raw) as LogsheetDraft;
  } catch {
    return memoryStore.get(templateId) ?? null;
  }
}

function writeToStorage(draft: LogsheetDraft): void {
  memoryStore.set(draft.templateId, draft);

  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      storageKey(draft.templateId),
      JSON.stringify(draft)
    );
  } catch {
    // Fallback to memory only
  }
}

export function saveDraft(draft: LogsheetDraft): LogsheetDraft {
  const saved: LogsheetDraft = {
    ...draft,
    status: "draft",
    updatedAt: new Date().toISOString(),
  };
  writeToStorage(saved);
  return saved;
}

export function loadDraft(templateId: string): LogsheetDraft | null {
  return readFromStorage(templateId);
}

export function submitDraft(
  templateId: string,
  values: LogsheetValues,
  existingId?: string
): LogsheetDraft {
  const existing = readFromStorage(templateId);
  const now = new Date().toISOString();

  const submitted: LogsheetDraft = {
    id: existingId ?? existing?.id ?? `${templateId}-${Date.now()}`,
    templateId,
    status: "submitted",
    values,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    submittedAt: now,
  };

  writeToStorage(submitted);
  return submitted;
}

export function clearDraft(templateId: string): void {
  memoryStore.delete(templateId);
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(storageKey(templateId));
  } catch {
    // ignore
  }
}
