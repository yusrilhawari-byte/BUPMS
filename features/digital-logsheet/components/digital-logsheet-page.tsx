"use client";

import { useMemo } from "react";

import { LogsheetLayout } from "@/features/digital-logsheet/components/logsheet-layout";
import { LogsheetSection } from "@/features/digital-logsheet/components/logsheet-section";
import { LogsheetToolbar } from "@/features/digital-logsheet/components/logsheet-toolbar";
import { LogsheetValidationSummary } from "@/features/digital-logsheet/components/logsheet-validation-summary";
import { useLogsheetForm } from "@/features/digital-logsheet/hooks/use-logsheet-form";
import { BOILER_DAILY_LOGSHEET_TEMPLATE } from "@/features/digital-logsheet/templates";

export function DigitalLogsheetPage() {
  const template = BOILER_DAILY_LOGSHEET_TEMPLATE;

  const {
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
  } = useLogsheetForm(template);

  const statusBanner = useMemo(() => {
    if (isSubmitted) {
      return (
        <div
          className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-800"
          role="status"
        >
          Logsheet submitted — operator data locked for this shift record.
        </div>
      );
    }
    if (submitMessage) {
      return (
        <div
          className="rounded-lg border border-border/70 bg-muted/20 px-4 py-3 text-sm"
          role="status"
        >
          {submitMessage}
        </div>
      );
    }
    return null;
  }, [isSubmitted, submitMessage]);

  return (
    <LogsheetLayout
      title={template.title}
      description={template.description}
      toolbar={
        <LogsheetToolbar
          autoSaveStatus={autoSaveStatus}
          isDirty={isDirty}
          lastSavedAt={lastSavedAt}
          isSubmitted={isSubmitted}
          onSaveDraft={saveDraftNow}
          onSubmit={submitForm}
          onReset={resetForm}
        />
      }
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        {statusBanner}
        <LogsheetValidationSummary validation={validation} />

        {template.sections.map((section) => (
          <LogsheetSection
            key={section.id}
            section={section}
            values={values}
            validation={validation}
            collapsed={Boolean(collapsedSections[section.id])}
            onToggle={toggleSection}
            onChange={updateField}
            disabled={isSubmitted}
          />
        ))}
      </div>
    </LogsheetLayout>
  );
}
