import { eventJournalService } from "@/features/platform-runtime/event-journal/services/event-journal.service";
import { projectionEngineService } from "@/features/platform-runtime/projection-engine/services/projection-engine.service";
import { notificationService } from "@/features/platform-runtime/notification-engine/services/notification.service";
import { memoryJobScheduler } from "@/features/platform-runtime/background-jobs/services/memory-job-scheduler.service";
import { runtimeSubscriberRegistry } from "@/features/platform-runtime/subscribers/runtime-subscriber-registry";

export type RuntimeDashboardMetrics = {
  totalEvents: number;
  eventsPerHour: number;
  activeSubscribers: number;
  registeredJobs: number;
  unreadNotifications: number;
  projections: Array<{
    name: string;
    status: string;
    lastAppliedAt: string | null;
    version: number;
    lastEventType: string | null;
  }>;
};

/**
 * Runtime observability service — no UI, consumed by future admin tooling.
 */
export class RuntimeDashboardService {
  getMetrics(): RuntimeDashboardMetrics {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

    return {
      totalEvents: eventJournalService.count(),
      eventsPerHour: eventJournalService.countSince(oneHourAgo),
      activeSubscribers: runtimeSubscriberRegistry.count(),
      registeredJobs: memoryJobScheduler.list().length,
      unreadNotifications: notificationService.listUnread().length,
      projections: projectionEngineService.getStatus().map((state) => ({
        name: state.name,
        status: state.status,
        lastAppliedAt: state.lastAppliedAt,
        version: state.version,
        lastEventType: state.lastEventType,
      })),
    };
  }
}

export const runtimeDashboardService = new RuntimeDashboardService();
