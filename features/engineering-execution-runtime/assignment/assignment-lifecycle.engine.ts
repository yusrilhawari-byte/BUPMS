import type { AutomationAssignment } from "@/features/engineering-automation/types/automation.types";
import type {
  AssignmentLifecycleStatus,
  RuntimeAssignmentStatus,
} from "@/features/engineering-execution-runtime/types/execution-runtime.types";

/** Maps automation status to assignment lifecycle status. */
function mapToAssignmentStatus(
  automationStatus: string,
  isPrimary: boolean
): AssignmentLifecycleStatus {
  if (automationStatus === "COMPLETED") return "COMPLETED";
  if (automationStatus === "IN_PROGRESS" && isPrimary) return "ACCEPTED";
  if (automationStatus === "SCHEDULED" || automationStatus === "IN_PROGRESS") return "ASSIGNED";
  return "PENDING";
}

/** Builds assignment lifecycle status from automation assignments. */
export function buildAssignmentStatuses(
  runtimeInstanceId: string,
  automationCode: string,
  assignments: AutomationAssignment[],
  automationStatus: string
): RuntimeAssignmentStatus[] {
  const now = new Date().toISOString();

  return assignments.map((assignment) => {
    const status = mapToAssignmentStatus(automationStatus, assignment.isPrimary);
    return {
      assignmentId: assignment.id,
      runtimeInstanceId,
      automationCode,
      role: assignment.role,
      assignee: assignment.assignee,
      status,
      assignedAt: now,
      acceptedAt: status === "ACCEPTED" || status === "COMPLETED" ? now : undefined,
    };
  });
}

/** Builds assignment statuses for all runtime instances. */
export function buildAllAssignmentStatuses(
  pairs: {
    runtimeInstanceId: string;
    automationCode: string;
    assignments: AutomationAssignment[];
    automationStatus: string;
  }[]
): RuntimeAssignmentStatus[] {
  return pairs.flatMap((pair) =>
    buildAssignmentStatuses(
      pair.runtimeInstanceId,
      pair.automationCode,
      pair.assignments,
      pair.automationStatus
    )
  );
}

/** Simulates reassignment of an assignment. */
export function reassignAssignment(
  status: RuntimeAssignmentStatus,
  newAssignee: string
): RuntimeAssignmentStatus {
  return {
    ...status,
    status: "REASSIGNED",
    reassignedTo: newAssignee,
    assignee: newAssignee,
    assignedAt: new Date().toISOString(),
    acceptedAt: undefined,
  };
}

/** Simulates acceptance of an assignment. */
export function acceptAssignment(
  status: RuntimeAssignmentStatus
): RuntimeAssignmentStatus {
  if (status.status !== "ASSIGNED" && status.status !== "PENDING") {
    return status;
  }
  return {
    ...status,
    status: "ACCEPTED",
    acceptedAt: new Date().toISOString(),
  };
}

/** Groups assignment statuses by lifecycle status. */
export function groupByAssignmentStatus(
  statuses: RuntimeAssignmentStatus[]
): Record<AssignmentLifecycleStatus, RuntimeAssignmentStatus[]> {
  const groups: Record<AssignmentLifecycleStatus, RuntimeAssignmentStatus[]> = {
    PENDING: [],
    ASSIGNED: [],
    ACCEPTED: [],
    REASSIGNED: [],
    COMPLETED: [],
    DECLINED: [],
  };

  for (const status of statuses) {
    groups[status.status].push(status);
  }

  return groups;
}

export const assignmentLifecycleEngine = {
  build: buildAssignmentStatuses,
  buildAll: buildAllAssignmentStatuses,
  reassign: reassignAssignment,
  accept: acceptAssignment,
  groupByStatus: groupByAssignmentStatus,
};
