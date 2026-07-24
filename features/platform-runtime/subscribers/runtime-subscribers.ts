import { PLATFORM_EVENT_NAMES } from "@/features/platform-integration/events/platform-events";
import { platformEventBus } from "@/features/platform-integration/services/platform-event-publisher";
import { projectionEngineService } from "@/features/platform-runtime/projection-engine/services/projection-engine.service";
import { notificationService } from "@/features/platform-runtime/notification-engine/services/notification.service";
import { memoryJobScheduler } from "@/features/platform-runtime/background-jobs/services/memory-job-scheduler.service";
import { runtimeDashboardService } from "@/features/platform-runtime/runtime-dashboard/services/runtime-dashboard.service";
import { runtimeSubscriberRegistry } from "@/features/platform-runtime/subscribers/runtime-subscriber-registry";

let initialized = false;

function subscribeAll(eventName: string, handler: (event: import("@/lib/core/domain/domain-event").DomainEvent) => void): void {
  platformEventBus.subscribe(eventName, handler);
  runtimeSubscriberRegistry.register();
}

/**
 * Registers platform runtime subscribers once.
 */
export function initializePlatformRuntime(): void {
  if (initialized) return;

  projectionEngineService.bootstrapAll();

  const eventNames = Object.values(PLATFORM_EVENT_NAMES);

  for (const eventName of eventNames) {
    subscribeAll(eventName, (event) => {
      projectionEngineService.apply(event);
      notificationService.handleEvent(event);
    });
  }

  memoryJobScheduler.register({
    id: "runtime.metrics.refresh",
    name: "Runtime Metrics Refresh",
    intervalMs: 60_000,
    enabled: true,
    handler: () => {
      runtimeDashboardService.getMetrics();
    },
  });

  initialized = true;
}
