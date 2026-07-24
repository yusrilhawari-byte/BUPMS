import { buildLiveDashboardReport } from "@/features/live-dashboard/builders/dashboard.builder";
import { buildTimeline } from "@/features/live-dashboard/builders/timeline.builder";
import { buildWidgets } from "@/features/live-dashboard/builders/widget.builder";
import { collectDashboardData } from "@/features/live-dashboard/collectors/dashboard-data.collector";
import { getDashboardStore } from "@/features/live-dashboard/repositories";
import { markFingerprintCurrent } from "@/features/live-dashboard/refresh/refresh-detector";
import type { LiveDashboardReport } from "@/features/live-dashboard/types";

class LiveDashboardService {
  private get repository() {
    return getDashboardStore().dashboards;
  }

  private persist() {
    getDashboardStore().persist();
  }

  buildDashboard(refreshSource = "build"): LiveDashboardReport {
    const report = buildLiveDashboardReport({ refreshSource });
    this.repository.create(report);
    this.persist();
    markFingerprintCurrent();
    return report;
  }

  refreshDashboard(): LiveDashboardReport {
    return this.buildDashboard("refresh");
  }

  buildWidgets() {
    const data = collectDashboardData();
    return buildWidgets(data);
  }

  buildTimeline() {
    const data = collectDashboardData();
    return buildTimeline(data);
  }

  findDashboard(dashboardId?: string): LiveDashboardReport | null {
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

  getLatest(): LiveDashboardReport {
    return this.findDashboard() ?? this.buildDashboard();
  }
}

export const liveDashboardService = new LiveDashboardService();
