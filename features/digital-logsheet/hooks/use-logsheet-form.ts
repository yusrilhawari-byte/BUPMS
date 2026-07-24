"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { AUTO_SAVE_DEBOUNCE_MS } from "@/features/digital-logsheet/constants/logsheet-config";
import {
  loadLogsheetDraft,
  resetLogsheetValues,
  saveLogsheetDraft,
  submitLogsheet,
} from "@/features/digital-logsheet/services/logsheet-service";
import {
  buildInitialValues,
  isLogsheetDirty,
} from "@/features/digital-logsheet/services/template-engine";
import type {
  AutoSaveStatus,
  LogsheetDraft,
  LogsheetFieldValue,
  LogsheetTemplate,
  LogsheetValidationResult,
  LogsheetValues,
} from "@/features/digital-logsheet/types";
import { validateLogsheet } from "@/features/digital-logsheet/validation";

export function useLogsheetForm(template: LogsheetTemplate) {
  const initialValues = useMemo(() => buildInitialValues(template), [template]);

  const [values, setValues] = useState<LogsheetValues>(initialValues);
  const [baselineValues, setBaselineValues] = useState<LogsheetValues>(initialValues);
  const [draft, setDraft] = useState<LogsheetDraft | null>(null);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(
        template.sections.map((section) => [
          section.id,
          section.defaultOpen === false,
        ])
      )
  );
  const [validation, setValidation] = useState<LogsheetValidationResult>({
    isValid: true,
    errors: [],
    warnings: [],
  });
  const [autoSaveStatus, setAutoSaveStatus] = useState<AutoSaveStatus>("idle");
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const autoSaveTimer = useRef<number | null>(null);

  const isDirty = useMemo(
    () => isLogsheetDirty(template, values, baselineValues),
    [template, values, baselineValues]
  );

  const isSubmitted = draft?.status === "submitted";

  useEffect(() => {
    const existing = loadLogsheetDraft(template.id);
    if (existing) {
      setDraft(existing);
      setValues(existing.values);
      setBaselineValues(existing.values);
      setLastSavedAt(existing.updatedAt);
      if (existing.status === "submitted") {
        setAutoSaveStatus("saved");
      }
    }
  }, [template.id]);

  useEffect(() => {
    setValidation(validateLogsheet(template, values));
  }, [template, values]);

  const persistDraft = useCallback(
    (nextValues: LogsheetValues) => {
      setAutoSaveStatus("saving");
      try {
        const saved = saveLogsheetDraft(template, nextValues, draft);
        setDraft(saved);
        setBaselineValues(saved.values);
        setLastSavedAt(saved.updatedAt);
        setAutoSaveStatus("saved");
      } catch {
        setAutoSaveStatus("error");
      }
    },
    [draft, template]
  );

  const scheduleAutoSave = useCallback(
    (nextValues: LogsheetValues) => {
      if (autoSaveTimer.current) {
        window.clearTimeout(autoSaveTimer.current);
      }
      setAutoSaveStatus("idle");
      autoSaveTimer.current = window.setTimeout(() => {
        persistDraft(nextValues);
      }, AUTO_SAVE_DEBOUNCE_MS);
    },
    [persistDraft]
  );

  const updateField = useCallback(
    (fieldId: string, value: LogsheetFieldValue) => {
      setValues((current) => {
        const next = { ...current, [fieldId]: value };
        if (!isSubmitted) {
          scheduleAutoSave(next);
        }
        return next;
      });
      setSubmitMessage(null);
    },
    [isSubmitted, scheduleAutoSave]
  );

  const saveDraftNow = useCallback(() => {
    if (autoSaveTimer.current) {
      window.clearTimeout(autoSaveTimer.current);
    }
    persistDraft(values);
  }, [persistDraft, values]);

  const submitForm = useCallback(() => {
    const result = validateLogsheet(template, values);
    setValidation(result);

    if (!result.isValid) {
      setSubmitMessage("Fix validation errors before submitting.");
      return result;
    }

    const outcome = submitLogsheet(template, values, draft);
    setSubmitMessage(outcome.message);

    if (outcome.success) {
      setDraft(outcome.draft);
      setBaselineValues(outcome.draft.values);
      setLastSavedAt(outcome.draft.submittedAt ?? outcome.draft.updatedAt);
      setAutoSaveStatus("saved");
    }

    return result;
  }, [draft, template, values]);

  const resetForm = useCallback(() => {
    if (autoSaveTimer.current) {
      window.clearTimeout(autoSaveTimer.current);
    }
    const resetValues = resetLogsheetValues(template);
    setValues(resetValues);
    setBaselineValues(resetValues);
    setDraft(null);
    setAutoSaveStatus("idle");
    setSubmitMessage(null);
    setLastSavedAt(null);
  }, [template]);

  const toggleSection = useCallback((sectionId: string) => {
    setCollapsedSections((current) => ({
      ...current,
      [sectionId]: !current[sectionId],
    }));
  }, []);

  useEffect(() => {
    return () => {
      if (autoSaveTimer.current) {
        window.clearTimeout(autoSaveTimer.current);
      }
    };
  }, []);

  return {
    values,
    validation,
    isDirty,
    isSubmitted,
    autoSaveStatus,
    submitMessage,
    lastSavedAt,
    collapsedSections,
    updateField,
    saveDraftNow,
    submitForm,
    resetForm,
    toggleSection,
  };
}
