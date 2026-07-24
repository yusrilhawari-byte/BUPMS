import type { LogsheetSubmittedEvent } from "@/features/platform-integration/events/platform-events";
import { PLATFORM_EVENT_NAMES } from "@/features/platform-integration/events/platform-events";
import { handleLogsheetSubmitted } from "@/features/platform-integration/services/logsheet-session-bridge.service";
import { platformEventBus } from "@/features/platform-integration/services/platform-event-publisher";

let initialized = false;

/**
 * Registers platform event subscribers once.
 */
export function initializePlatformIntegration(): void {
  if (initialized) return;

  platformEventBus.subscribe(PLATFORM_EVENT_NAMES.logsheetSubmitted, (event) => {
    handleLogsheetSubmitted(event as LogsheetSubmittedEvent);
  });

  initialized = true;
}

initializePlatformIntegration();
