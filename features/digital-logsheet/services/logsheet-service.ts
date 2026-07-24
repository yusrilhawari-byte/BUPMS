import { validateLogsheet } from "@/features/digital-logsheet/validation";
import type {
  LogsheetDraft,
  LogsheetSubmitResult,
  LogsheetTemplate,
  LogsheetValues,
} from "@/features/digital-logsheet/types";
import {
  loadDraft as loadDraftFromRepo,
  saveDraft as saveDraftToRepo,
  submitDraft as submitDraftToRepo,
} from "@/features/digital-logsheet/repository/draft-repository";
import { buildInitialValues } from "@/features/digital-logsheet/services/template-engine";
import {
  publishDraftSaved,
  publishLogsheetSubmitted,
} from "@/features/platform-integration/application/logsheet-integration";

export function createDraftFromTemplate(template: LogsheetTemplate): LogsheetDraft {
  const now = new Date().toISOString();
  return {
    id: `${template.id}-${Date.now()}`,
    templateId: template.id,
    status: "draft",
    values: buildInitialValues(template),
    createdAt: now,
    updatedAt: now,
  };
}

export function saveLogsheetDraft(
  template: LogsheetTemplate,
  values: LogsheetValues,
  existing?: LogsheetDraft | null
): LogsheetDraft {
  const now = new Date().toISOString();
  const draft: LogsheetDraft = {
    id: existing?.id ?? `${template.id}-${Date.now()}`,
    templateId: template.id,
    status: "draft",
    values,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };

  const saved = saveDraftToRepo(draft);
  publishDraftSaved({
    logsheetId: saved.id,
    templateId: saved.templateId,
  });

  return saved;
}

export function loadLogsheetDraft(templateId: string): LogsheetDraft | null {
  return loadDraftFromRepo(templateId);
}

export function submitLogsheet(
  template: LogsheetTemplate,
  values: LogsheetValues,
  existing?: LogsheetDraft | null
): LogsheetSubmitResult {
  const validation = validateLogsheet(template, values);

  if (!validation.isValid) {
    return {
      success: false,
      draft: {
        id: existing?.id ?? `${template.id}-pending`,
        templateId: template.id,
        status: "draft",
        values,
        createdAt: existing?.createdAt ?? new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      message: "Submission blocked — resolve validation errors first.",
    };
  }

  const draft = submitDraftToRepo(template.id, values, existing?.id);

  publishLogsheetSubmitted({
    logsheetId: draft.id,
    templateId: draft.templateId,
    values: draft.values,
    submittedAt: draft.submittedAt ?? draft.updatedAt,
  });

  return {
    success: true,
    draft,
    message: "Logsheet submitted successfully.",
  };
}

export function resetLogsheetValues(template: LogsheetTemplate): LogsheetValues {
  return buildInitialValues(template);
}
