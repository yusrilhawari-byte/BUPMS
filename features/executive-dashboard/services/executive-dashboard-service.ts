import { buildExecutiveDashboardReport } from "@/features/executive-dashboard/builders/dashboard.builder";
import { buildExecutiveKPIs, buildInsights, buildScorecards } from "@/features/executive-dashboard/builders/scorecard.builder";
import { collectExecutiveData } from "@/features/executive-dashboard/collectors/executive-data.collector";
import { getExecutiveStore } from "@/features/executive-dashboard/repositories";
import { buildExecutiveTimeline } from "@/features/executive-dashboard/timeline/executive-timeline.builder";
import { buildExecutiveWidgets } from "@/features/executive-dashboard/widgets/widget.builder";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";

class ExecutiveDashboardService {
  private get repository() {
    return getExecutiveStore().dashboards;
  }

  private persist() {
    getExecutiveStore().persist();
  }

  buildDashboard(refreshSource = "build"): ExecutiveDashboardReport {
    const report = buildExecutiveDashboardReport(refreshSource);
    this.repository.create(report);
    this.persist();
    return report;
  }

  refreshDashboard(): ExecutiveDashboardReport {
    return this.buildDashboard("refresh");
  }

  buildWidgets() {
    const report = this.getLatest();
    return buildExecutiveWidgets(report);
  }

  buildScorecards() {
    const data = collectExecutiveData();
    return buildScorecards(data);
  }

  buildInsights() {
    const data = collectExecutiveData();
    return buildInsights(data);
  }

  findDashboard(dashboardId?: string): ExecutiveDashboardReport | null {
    if (dashboardId) {
      return this.repository.findById(dashboardId);
    }
    const reports = this.repository.findAll();
    return (
      reports.sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )[0] ?? null
    );
  }

  getLatest(): ExecutiveDashboardReport {
    return this.findDashboard() ?? this.buildDashboard();
  }

  getTimeline() {
    const data = collectExecutiveData();
    return buildExecutiveTimeline(data);
  }
}

export const executiveDashboardService = new ExecutiveDashboardService();
