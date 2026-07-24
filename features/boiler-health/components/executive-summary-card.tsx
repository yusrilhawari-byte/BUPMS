import { SectionCard } from "@/components/ui/section-card";
import { ExecutiveKpiCard } from "@/features/dashboard/components/executive-kpi-section";
import type { IKpiCard } from "@/shared/interfaces";

type ExecutiveSummaryCardProps = {
  kpis: IKpiCard[];
  onKpiAnalysis?: (kpiId: string) => void;
};

export function ExecutiveSummaryCard({
  kpis,
  onKpiAnalysis,
}: ExecutiveSummaryCardProps) {
  return (
    <SectionCard
      title="Executive Summary"
      description="Key performance indicators for the selected boiler and shift."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        {kpis.map((kpi) => (
          <ExecutiveKpiCard
            key={kpi.id}
            kpi={kpi}
            showSparkline={false}
            showAnalysisLink={false}
            onOpenAnalysis={onKpiAnalysis}
          />
        ))}
      </div>
    </SectionCard>
  );
}
