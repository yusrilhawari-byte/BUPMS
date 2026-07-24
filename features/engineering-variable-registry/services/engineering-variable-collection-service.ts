import { withCollectionStrategy } from "@/features/engineering-variable-registry/registry/collection-strategy-presets";
import { engineeringVariableService } from "@/features/engineering-variable-registry/services/engineering-variable-service";
import type {
  CollectionMethod,
  CollectionFrequency,
  CollectionQuery,
  CollectionScheduleEntry,
  EngineeringVariableRecord,
  ShiftType,
  VariableWithCollectionStrategy,
} from "@/features/engineering-variable-registry/types";
import {
  buildDueTimesForShift,
  isVariableDueInShift,
  resolveShiftAt,
  sortByDisplayOrder,
  toScheduleEntry,
} from "@/features/engineering-variable-registry/utils/collection-strategy";

function normalizeVariables(
  variables: EngineeringVariableRecord[]
): VariableWithCollectionStrategy[] {
  return variables
    .filter((v) => v.status === "active" && v.active && v.visible)
    .map((v) => withCollectionStrategy(v));
}

function applyCollectionFilters(
  variables: VariableWithCollectionStrategy[],
  query: CollectionQuery
): VariableWithCollectionStrategy[] {
  let filtered = variables;

  if (query.plantId) {
    filtered = filtered.filter((v) => v.plantId === query.plantId);
  }
  if (query.equipmentId) {
    filtered = filtered.filter((v) => v.equipmentId === query.equipmentId);
  }
  if (query.responsibleRole) {
    filtered = filtered.filter(
      (v) => v.collectionStrategy.responsibleRole === query.responsibleRole
    );
  }

  return filtered;
}

class EngineeringVariableCollectionService {
  private getActiveVariables(query: CollectionQuery = {}): VariableWithCollectionStrategy[] {
    const all = engineeringVariableService.list({ status: "active", pageSize: 500 }).items;
    return applyCollectionFilters(normalizeVariables(all), query);
  }

  findDueVariables(query: CollectionQuery = {}): VariableWithCollectionStrategy[] {
    const at = query.at ?? new Date();
    const shift = query.shift ?? resolveShiftAt(at);
    const variables = this.getActiveVariables(query);

    const due = variables.filter((variable) =>
      isVariableDueInShift(variable.collectionStrategy, shift, at)
    );

    return sortByDisplayOrder(due);
  }

  findShiftVariables(shift: ShiftType, query: CollectionQuery = {}): VariableWithCollectionStrategy[] {
    const variables = this.getActiveVariables(query);
    const filtered = variables.filter((v) => v.collectionStrategy.shifts.includes(shift));
    return sortByDisplayOrder(filtered);
  }

  findCollectionSchedule(
    shift: ShiftType,
    at: Date = new Date(),
    query: CollectionQuery = {}
  ): CollectionScheduleEntry[] {
    const variables = this.findShiftVariables(shift, query);
    const schedule: CollectionScheduleEntry[] = [];

    for (const variable of variables) {
      const dueTimes = buildDueTimesForShift(variable.collectionStrategy, shift, at);
      for (const dueAt of dueTimes) {
        schedule.push(toScheduleEntry(variable, dueAt, shift));
      }
    }

    return schedule.sort(
      (a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime()
    );
  }

  findByFrequency(
    frequency: CollectionFrequency,
    query: CollectionQuery = {}
  ): VariableWithCollectionStrategy[] {
    const variables = this.getActiveVariables(query);
    return sortByDisplayOrder(
      variables.filter((v) => v.collectionStrategy.collectionFrequency === frequency)
    );
  }

  findByMethod(
    method: CollectionMethod,
    query: CollectionQuery = {}
  ): VariableWithCollectionStrategy[] {
    const variables = this.getActiveVariables(query);
    return sortByDisplayOrder(
      variables.filter((v) => v.collectionStrategy.collectionMethod === method)
    );
  }

  getStrategyForCode(code: string): VariableWithCollectionStrategy | null {
    const variable = engineeringVariableService.findByCode(code);
    return variable ? withCollectionStrategy(variable) : null;
  }
}

export const engineeringVariableCollectionService = new EngineeringVariableCollectionService();
