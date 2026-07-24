"use client";

import Link from "next/link";
import { X } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { MOTION_CLASSES } from "@/features/experience/constants/animation-system";
import { TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import { productLabel } from "@/features/experience/constants/product-language";
import { useExperiencePresentation } from "@/features/experience/hooks/use-investigation";
import type { EquipmentQuickCardV2View } from "@/features/experience/types/investigation.types";
import { cn } from "@/lib/utils";

type EquipmentQuickCardV2Props = {
  view: EquipmentQuickCardV2View;
  open: boolean;
  onClose: () => void;
};

/** APP-007 Part H — Equipment Quick Card V2. */
export function EquipmentQuickCardV2({ view, open, onClose }: EquipmentQuickCardV2Props) {
  const { reducedMotion } = useExperiencePresentation();

  if (!open) return null;

  const rows: Array<{ label: string; value: string | null }> = [
    { label: "Health", value: view.healthScore != null ? `${view.healthScore.toFixed(1)}%` : "—" },
    { label: "Availability", value: view.availability },
    { label: "Efficiency", value: view.efficiency },
    { label: "Current Recommendation", value: view.currentRecommendation },
    { label: "Mission", value: view.currentMission },
    { label: "Last Inspection", value: view.lastInspection },
    { label: "Trend", value: view.trend },
    { label: "Estimated Loss", value: view.estimatedLoss },
    { label: "Expected Saving", value: view.expectedSaving },
    { label: "Latest Alarm", value: view.latestAlarm },
  ];

  return (
    <>
      <button type="button" className="fixed inset-0 z-50 bg-black/60" onClick={onClose} aria-label="Close" />
      <aside
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border/40 bg-card shadow-2xl",
          motionClass("drawer", reducedMotion)
        )}
        aria-label={productLabel("quickCard")}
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

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          <ExperienceStatusBadge status={view.status} />
          {rows.map(({ label, value }) => (
            <div key={label}>
              <p className={TYPOGRAPHY.label}>{label}</p>
              <p className="mt-1 text-sm">{value ?? "—"}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-border/30 p-4">
          <Link href={view.investigationHref} className={buttonVariants({ size: "sm" })}>
            Open Investigation
          </Link>
          <Link href={view.dashboardHref} className={buttonVariants({ variant: "outline", size: "sm" })}>
            Plant Overview
          </Link>
          <Link href={view.timelineHref} className={buttonVariants({ variant: "outline", size: "sm" })}>
            Timeline
          </Link>
          <Link href={view.evidenceHref} className={buttonVariants({ variant: "outline", size: "sm" })}>
            {productLabel("evidencePackage")}
          </Link>
        </div>
      </aside>
    </>
  );
}

function motionClass(key: keyof typeof MOTION_CLASSES, reduced: boolean) {
  if (reduced) return "";
  return MOTION_CLASSES[key];
}
