"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { COMPOSITE, TRANSITIONS, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import { cn } from "@/lib/utils";

type EngineeringEvidenceSectionProps = {
  report: ExecutiveDashboardReport;
  className?: string;
};

export function EngineeringEvidenceSection({ report, className }: EngineeringEvidenceSectionProps) {
  const [open, setOpen] = useState(false);
  const [internalsOpen, setInternalsOpen] = useState(false);

  return (
    <section className={cn(COMPOSITE.card, "overflow-hidden", className)} aria-label="Engineering evidence">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "flex w-full items-center justify-between px-6 py-4 text-left",
          TRANSITIONS.fast,
          "hover:bg-muted/10"
        )}
        aria-expanded={open}
      >
        <div>
          <h2 className={TYPOGRAPHY.sectionTitle}>Engineering Evidence</h2>
          <p className="text-sm text-muted-foreground">Observation, correlation, mission, validation</p>
        </div>
        <ChevronDown className={cn("size-5 transition-transform duration-200", open && "rotate-180")} />
      </button>

      {open ? (
        <div className={cn("space-y-4 border-t border-border/30 px-6 py-4", TRANSITIONS.fade)}>
          <EvidenceBlock title="Observation" content={report.liveDashboard.plantHealth?.headline ?? "—"} />
          <EvidenceBlock title="Correlation" content={report.insights[0]?.description ?? "—"} />
          <EvidenceBlock title="Mission" content={report.liveDashboard.currentCheckpoint ?? "No active checkpoint"} />
          <EvidenceBlock title="Recommendation Detail" content={report.recommendations[0]?.title ?? "—"} />
          <EvidenceBlock title="Trend" content={report.liveDashboard.analysisReport?.trends[0]?.label ?? "—"} />
          <EvidenceBlock title="Timeline" content={`${report.timeline.length} events recorded`} />
          <EvidenceBlock title="Snapshot" content={report.liveDashboard.latestExecution?.snapshotId ?? "—"} />
          <EvidenceBlock title="Validation" content={report.latestValidation?.summary ?? report.systemStatus} />

          <div className="rounded-xl border border-border/20 bg-muted/10">
            <button
              type="button"
              onClick={() => setInternalsOpen(!internalsOpen)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium"
              aria-expanded={internalsOpen}
            >
              Engineering Internals
              <ChevronDown className={cn("size-4 transition-transform duration-200", internalsOpen && "rotate-180")} />
            </button>
            {internalsOpen ? (
              <div className="space-y-3 border-t border-border/20 px-4 py-3">
                <InternalsRow label="Pipeline" value={`${report.liveDashboard.executionSummary?.pipelineSuccess ?? 0}% success`} />
                <InternalsRow label="Validation" value={report.latestValidation ? `${report.latestValidation.overallScore}%` : "—"} />
                <InternalsRow label="Snapshot" value={report.liveDashboard.latestExecution?.snapshotId ?? "—"} />
                <InternalsRow label="Execution" value={report.liveDashboard.executionSummary?.status ?? "—"} />
                <InternalsRow label="Enterprise Metrics" value={`Health ${report.enterpriseHealth}%`} />
                <InternalsRow label="Fleet Health" value={`${report.fleetHealth}%`} />
                <InternalsRow label="Mission Runtime" value={report.liveDashboard.currentRoute ?? "—"} />
                <InternalsRow label="Engineering Confidence" value={`${Math.round((report.liveDashboard.executionSummary?.confidence ?? 0) * 100)}%`} />
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}

function EvidenceBlock({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <p className={TYPOGRAPHY.label}>{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{content}</p>
    </div>
  );
}

function InternalsRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium tabular-nums">{value}</span>
    </div>
  );
}
