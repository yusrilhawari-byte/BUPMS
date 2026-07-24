import {
  FREQUENCY_INTERVAL_MINUTES,
  SHIFT_WINDOWS,
} from "@/features/engineering-variable-registry/constants/collection-strategy";
import type {
  CollectionFrequency,
  CollectionScheduleEntry,
  EngineeringVariableCollectionStrategy,
  ShiftType,
} from "@/features/engineering-variable-registry/types";

export function resolveShiftAt(date: Date): Exclude<ShiftType, "custom"> {
  const hour = date.getHours();
  if (hour >= SHIFT_WINDOWS.morning.startHour && hour < SHIFT_WINDOWS.morning.endHour) {
    return "morning";
  }
  if (hour >= SHIFT_WINDOWS.afternoon.startHour && hour < SHIFT_WINDOWS.afternoon.endHour) {
    return "afternoon";
  }
  return "night";
}

export function isVariableDueInShift(
  strategy: EngineeringVariableCollectionStrategy,
  shift: ShiftType,
  at: Date
): boolean {
  if (!strategy.shifts.includes(shift) && shift !== "custom") {
    return false;
  }

  if (strategy.collectionFrequency === "on-demand") {
    return false;
  }

  if (strategy.collectionFrequency === "continuous" || strategy.dueLogic === "continuous") {
    return true;
  }

  const hour = at.getHours();

  switch (strategy.collectionFrequency) {
    case "every-shift":
      return strategy.dueLogic === "shift-start" || strategy.dueLogic === "shift-end";
    case "every-2-hours":
    case "every-4-hours": {
      const interval = FREQUENCY_INTERVAL_MINUTES[strategy.collectionFrequency] ?? 120;
      if (strategy.customScheduleHours.length > 0) {
        return strategy.customScheduleHours.includes(hour);
      }
      return hour % (interval / 60) === 0;
    }
    case "daily":
      return hour === getShiftStartHour(shift);
    default:
      return strategy.customScheduleHours.includes(hour);
  }
}

export function getShiftStartHour(shift: ShiftType): number {
  if (shift === "morning") return SHIFT_WINDOWS.morning.startHour;
  if (shift === "afternoon") return SHIFT_WINDOWS.afternoon.startHour;
  if (shift === "night") return SHIFT_WINDOWS.night.startHour;
  return 6;
}

export function buildDueTimesForShift(
  strategy: EngineeringVariableCollectionStrategy,
  shift: ShiftType,
  date: Date
): Date[] {
  const base = new Date(date);
  base.setMinutes(0, 0, 0);

  if (strategy.collectionFrequency === "continuous") {
    return [base];
  }

  if (strategy.customScheduleHours.length > 0) {
    return strategy.customScheduleHours.map((hour) => {
      const due = new Date(base);
      due.setHours(hour, 0, 0, 0);
      return due;
    });
  }

  const intervalHours = (FREQUENCY_INTERVAL_MINUTES[strategy.collectionFrequency] ?? 120) / 60;
  if (intervalHours <= 0) {
    const start = getShiftStartHour(shift);
    const due = new Date(base);
    due.setHours(start, 0, 0, 0);
    return [due];
  }

  const startHour = getShiftStartHour(shift);
  const endHour =
    shift === "morning"
      ? SHIFT_WINDOWS.morning.endHour
      : shift === "afternoon"
        ? SHIFT_WINDOWS.afternoon.endHour
        : SHIFT_WINDOWS.night.endHour;

  const dueTimes: Date[] = [];
  for (let hour = startHour; hour < (endHour > startHour ? endHour : 24); hour += intervalHours) {
    const due = new Date(base);
    due.setHours(hour, 0, 0, 0);
    dueTimes.push(due);
  }

  return dueTimes;
}

export function sortByDisplayOrder<
  T extends { collectionStrategy: EngineeringVariableCollectionStrategy }
>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => a.collectionStrategy.displayOrder - b.collectionStrategy.displayOrder
  );
}

export function groupByFrequency<
  T extends { collectionStrategy: EngineeringVariableCollectionStrategy }
>(items: T[]): Record<CollectionFrequency, T[]> {
  const grouped = {} as Record<CollectionFrequency, T[]>;
  for (const item of items) {
    const key = item.collectionStrategy.collectionFrequency;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(item);
  }
  return grouped;
}

export function toScheduleEntry(
  variable: {
    id: string;
    code: string;
    name: string;
    equipmentId: string;
    collectionStrategy: EngineeringVariableCollectionStrategy;
  },
  dueAt: Date,
  shift: ShiftType
): CollectionScheduleEntry {
  return {
    variableId: variable.id,
    variableCode: variable.code,
    variableName: variable.name,
    equipmentId: variable.equipmentId,
    dueAt: dueAt.toISOString(),
    shift,
    collectionStrategy: variable.collectionStrategy,
  };
}
