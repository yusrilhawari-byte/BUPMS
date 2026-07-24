"use client";

import Link from "next/link";
import { X } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { COMPOSITE, TRANSITIONS, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import type { EquipmentQuickCardView } from "@/features/experience/types/executive-view.types";
import { cn } from "@/lib/utils";

type EquipmentQuickCardProps = {
  view: EquipmentQuickCardView;
  open: boolean;
  onClose: () => void;
  className?: string;
};

export function EquipmentQuickCard({ view, open, onClose, className }: EquipmentQuickCardProps) {
  if (!open) return null;

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-50 bg-black/60"
        onClick={onClose}
        aria-label="Close equipment quick card"
      />
      <aside
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border/40 bg-card shadow-2xl",
          TRANSITIONS.slide,
          className
        )}
        aria-label={`${view.equipmentName} quick card`}
      >
        <div className="flex items-start justify-between border-b border-border/30 p-6">
          <div>
            <h2 className={TYPOGRAPHY.sectionTitle}>{view.equipmentName}</h2>
            <p className="text-sm text-muted-foreground">{view.equipmentCode}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close">
            <X />
          </Button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <div className="flex items-center gap-2">
            <ExperienceStatusBadge status={view.operationalStatus} label={view.operationalState} />
          </div>

          <QuickCardRow label="Current Mission" value={view.currentMission ?? "—"} />
          <QuickCardRow label="Latest Recommendation" value={view.latestRecommendation ?? "—"} />
          <QuickCardRow label="Last Inspection" value={view.lastInspection ?? "—"} />
          <QuickCardRow label="Latest Alarm" value={view.latestAlarm ?? "—"} />
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-border/30 p-4">
          <Link href={view.dashboardHref} className={buttonVariants({ variant: "outline", size: "sm" })}>
            Open Dashboard
          </Link>
          <Link href={view.logsheetHref} className={buttonVariants({ variant: "outline", size: "sm" })}>
            Open Logsheet
          </Link>
          <Link href={view.timelineHref} className={buttonVariants({ variant: "outline", size: "sm" })}>
            Open Timeline
          </Link>
          <Link href={view.evidenceHref} className={buttonVariants({ variant: "outline", size: "sm" })}>
            Open Evidence
          </Link>
        </div>
      </aside>
    </>
  );
}

function QuickCardRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className={TYPOGRAPHY.label}>{label}</p>
      <p className="mt-1 text-sm text-foreground">{value}</p>
    </div>
  );
}
