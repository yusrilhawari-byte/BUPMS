"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, FileDown } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  isEngineeringCapabilityEvidence,
  type IEngineeringCapabilityEvidence,
} from "@/shared/evidence/capability-evidence-types";
import {
  isCorrelationEvidence,
  type ICorrelationEvidence,
} from "@/shared/evidence/correlation-evidence-types";
import type { IInvestigationEvidence } from "@/shared/evidence/investigation-types";
import { cn } from "@/lib/utils";

export type EvidenceDrawerContent =
  | IInvestigationEvidence
  | IEngineeringCapabilityEvidence
  | ICorrelationEvidence;

type EvidenceDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  evidence: EvidenceDrawerContent;
  onExportInvestigation?: () => void;
  className?: string;
};

const PARAMETER_STATUS_STYLES = {
  normal: "text-foreground",
  warning: "text-amber-600",
  critical: "text-red-600",
} as const;

export function EvidenceDrawer({
  open,
  onOpenChange,
  evidence,
  onExportInvestigation,
  className,
}: EvidenceDrawerProps) {
  const router = useRouter();
  const isCorrelation = isCorrelationEvidence(evidence);
  const isCapability =
    !isCorrelation && isEngineeringCapabilityEvidence(evidence);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className={cn("flex w-full flex-col overflow-y-auto sm:max-w-lg", className)}
      >
        <SheetHeader className="border-b border-border/70 pb-4">
          <SheetTitle>{evidence.title}</SheetTitle>
          <SheetDescription>
            {evidence.equipmentName} — Evidence Package
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 space-y-5 py-4">
          {isCorrelation ? (
            <CorrelationEvidenceContent evidence={evidence} />
          ) : isCapability ? (
            <CapabilityEvidenceContent evidence={evidence} />
          ) : (
            <InvestigationEvidenceContent evidence={evidence} />
          )}

          <div className="flex items-center justify-between rounded-lg border border-border/70 bg-primary/5 px-4 py-3">
            <span className="text-sm font-medium">Confidence Score</span>
            <Badge className="text-base font-semibold">
              {evidence.confidenceScore}%
            </Badge>
          </div>
        </div>

        <div className="mt-auto space-y-2 border-t border-border/70 pt-4">
          <Button className="w-full" onClick={onExportInvestigation}>
            <FileDown />
            Export Investigation
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => router.push("/mission-control")}
          >
            <ArrowLeft />
            Back to Mission Control
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function CorrelationEvidenceContent({
  evidence,
}: {
  evidence: ICorrelationEvidence;
}) {
  return (
    <>
      <EvidenceSection title="Observation" content={evidence.observation} />
      <EvidenceSection
        title="Capability Findings"
        content={evidence.capabilityFindings}
      />
      <EvidenceSection
        title="Correlation Analysis"
        content={evidence.correlationAnalysis}
      />
      <EvidenceSection
        title="Engineering Meaning"
        content={evidence.engineeringMeaning}
      />
      <EvidenceSection
        title="Business Impact"
        content={evidence.businessImpact}
      />
      <EvidenceSection
        title="Recommendation"
        content={evidence.recommendation}
      />
      <EvidenceSection
        title="Engineering References"
        content={evidence.engineeringReferences}
      />
    </>
  );
}

function CapabilityEvidenceContent({
  evidence,
}: {
  evidence: IEngineeringCapabilityEvidence;
}) {
  return (
    <>
      <EvidenceSection title="Observation" content={evidence.observation} />
      <EvidenceSection
        title="Engineering Calculation"
        content={evidence.calculationSummary}
      />
      <EvidenceSection
        title="Target Comparison"
        content={evidence.targetComparison}
      />
      <EvidenceSection
        title={evidence.engineeringMeaningLabel ?? "Engineering Meaning"}
        content={evidence.engineeringMeaning}
      />
      <EvidenceListSection
        title={evidence.possibleCausesLabel ?? "Possible Causes"}
        items={evidence.possibleCauses}
      />
      <EvidenceSection
        title="Recommendation"
        content={evidence.recommendation}
      />
      <EvidenceSection
        title="Business Impact"
        content={evidence.businessImpact}
      />
      {evidence.fuelCostImpact ? (
        <EvidenceSection
          title="Estimated Fuel Cost Impact"
          content={evidence.fuelCostImpact}
        />
      ) : null}
      <EvidenceSection
        title="Engineering Reference"
        content={evidence.engineeringReference}
      />
    </>
  );
}

function InvestigationEvidenceContent({
  evidence,
}: {
  evidence: IInvestigationEvidence;
}) {
  return (
    <>
      <EvidenceSection title="Observation" content={evidence.observation} />

      <div>
        <h3 className="mb-2 text-sm font-medium">Related Parameters</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {evidence.relatedParameters.map((param) => (
            <div
              key={param.name}
              className="rounded-lg border border-border/70 bg-muted/10 px-3 py-2"
            >
              <p className="text-xs text-muted-foreground">{param.name}</p>
              <p
                className={cn(
                  "text-sm font-semibold",
                  param.status
                    ? PARAMETER_STATUS_STYLES[param.status]
                    : "text-foreground"
                )}
              >
                {param.value} {param.unit}
              </p>
            </div>
          ))}
        </div>
      </div>

      <EvidenceSection
        title="Engineering Explanation"
        content={evidence.engineeringExplanation}
      />
      <EvidenceSection
        title="Business Impact"
        content={evidence.businessImpact}
      />
      <EvidenceSection
        title="Recommendation"
        content={evidence.recommendation}
      />
    </>
  );
}

function EvidenceSection({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  return (
    <div>
      <h3 className="mb-2 text-sm font-medium">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{content}</p>
      <Separator className="mt-4" />
    </div>
  );
}

function EvidenceListSection({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h3 className="mb-2 text-sm font-medium">{title}</h3>
      <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Separator className="mt-4" />
    </div>
  );
}
