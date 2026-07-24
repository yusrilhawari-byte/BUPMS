/**
 * Standardized alarm priority configuration.
 * No hardcoded priorities inside UI — import from here.
 */

export type AlarmPriorityLevel =
  | "critical"
  | "high"
  | "medium"
  | "low"
  | "information";

export type AlarmPriorityConfig = {
  level: AlarmPriorityLevel;
  displayLabel: string;
  color: string;
  escalationOrder: number;
  /** Placeholder for future notification routing rules */
  notificationRule: string | null;
};

export const ALARM_PRIORITIES: AlarmPriorityConfig[] = [
  {
    level: "critical",
    displayLabel: "Critical",
    color: "#DC2626",
    escalationOrder: 1,
    notificationRule: null, // TODO: Immediate SMS + email + dashboard alert
  },
  {
    level: "high",
    displayLabel: "High",
    color: "#EA580C",
    escalationOrder: 2,
    notificationRule: null, // TODO: Email + dashboard alert within 5 minutes
  },
  {
    level: "medium",
    displayLabel: "Medium",
    color: "#D97706",
    escalationOrder: 3,
    notificationRule: null, // TODO: Dashboard alert within 15 minutes
  },
  {
    level: "low",
    displayLabel: "Low",
    color: "#64748B",
    escalationOrder: 4,
    notificationRule: null, // TODO: Dashboard log only
  },
  {
    level: "information",
    displayLabel: "Information",
    color: "#2563EB",
    escalationOrder: 5,
    notificationRule: null, // TODO: Event log only
  },
];

export function getAlarmPriority(
  level: AlarmPriorityLevel
): AlarmPriorityConfig | undefined {
  return ALARM_PRIORITIES.find((priority) => priority.level === level);
}
