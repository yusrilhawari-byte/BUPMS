import { PlantHealthCard } from "@/features/operator-analysis/components/plant-health-card";
import { EquipmentHealthCard } from "@/features/operator-analysis/components/equipment-health-card";
import { RecommendationCard } from "@/features/operator-analysis/components/recommendation-card";
import { AlarmCard } from "@/features/operator-analysis/components/alarm-card";
import { TrendCard } from "@/features/operator-analysis/components/trend-card";
import { ConfidenceCard, PipelineSummaryCard } from "@/features/operator-analysis/components/confidence-card";
import { ActionCard } from "@/features/operator-analysis/components/action-card";
import { AnalysisTimeline } from "@/features/operator-analysis/components/analysis-timeline";
import type { OperatorAnalysisReport } from "@/features/operator-analysis/types";

type OperatorAnalysisPanelProps = {
  report: OperatorAnalysisReport;
  compact?: boolean;
};

export function OperatorAnalysisPanel({ report, compact = false }: OperatorAnalysisPanelProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-primary/20 bg-gradient-to-b from-primary/5 to-transparent p-4">
      <header>
        <h2 className="text-lg font-semibold">Live Engineering Analysis</h2>
        <p className="text-sm text-muted-foreground">
          Operational summary — updated {new Date(report.lastUpdated).toLocaleString()}
        </p>
      </header>

      <PlantHealthCard health={report.plantHealth} />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {report.statusCards.map((card) => (
          <EquipmentHealthCard key={card.domain} card={card} />
        ))}
      </div>

      {!compact ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {report.trends.map((trend) => (
              <TrendCard key={trend.id} trend={trend} />
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Top Recommendations</h3>
              {report.topRecommendations.length === 0 ? (
                <p className="text-sm text-muted-foreground">No recommendations at this time.</p>
              ) : (
                report.topRecommendations.map((rec) => (
                  <RecommendationCard key={rec.id} recommendation={rec} />
                ))
              )}
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-medium">Active Alarms & Warnings</h3>
              {report.activeAlarms.length === 0 && report.warnings.length === 0 ? (
                <p className="text-sm text-muted-foreground">No active alarms.</p>
              ) : (
                <>
                  {report.activeAlarms.slice(0, 4).map((alarm) => (
                    <AlarmCard key={alarm.id} alarm={alarm} />
                  ))}
                  {report.warnings.slice(0, 3).map((warning, i) => (
                    <p key={i} className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                      {warning}
                    </p>
                  ))}
                </>
              )}
            </div>
          </div>

          {report.immediateActions.length > 0 ? (
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Immediate Actions</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {report.immediateActions.map((action) => (
                  <ActionCard key={action.id} action={action} />
                ))}
              </div>
            </div>
          ) : null}

          {report.insights.length > 0 ? (
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Engineering Insights</h3>
              <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                {report.insights.map((insight, i) => (
                  <li key={i}>{insight}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="grid gap-3 sm:grid-cols-2">
            <ConfidenceCard confidence={report.confidenceScore} />
            <PipelineSummaryCard report={report} />
          </div>

          <AnalysisTimeline report={report} />
        </>
      ) : null}
    </section>
  );
}
