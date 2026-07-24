import { generateId } from "@/lib/core/utils/id";
import type { EngineeringWorkOrder } from "@/features/engineering-work-order/types/work-order.types";
import type {
  AssignmentRole,
  AutomationAssignment,
  AutomationTemplate,
} from "@/features/engineering-automation/types/automation.types";
import {
  DEFAULT_ASSIGNEE_BY_ROLE,
  MANAGER_REQUIRED_RISK_LEVELS,
} from "@/features/engineering-automation/constants/automation-config";

/** Resolves assignee name for role and department. */
function resolveAssignee(role: AssignmentRole, department: string): string {
  if (role === "OPERATOR") return `${department} Operator`;
  if (role === "SUPERVISOR") return `${department} Supervisor`;
  return DEFAULT_ASSIGNEE_BY_ROLE[role];
}

/** Determines if vendor assignment is required. */
function requiresVendor(workOrder: EngineeringWorkOrder): boolean {
  const skill = workOrder.requiredSkill.toLowerCase();
  return (
    skill.includes("vendor") ||
    skill.includes("contractor") ||
    workOrder.requiredDepartment.toLowerCase().includes("vendor")
  );
}

/** Builds assignments from template and work order context. */
export function buildAssignments(
  automationId: string,
  automationCode: string,
  template: AutomationTemplate,
  workOrder: EngineeringWorkOrder
): AutomationAssignment[] {
  const assignments: AutomationAssignment[] = [];

  for (const assignmentTemplate of template.defaultAssignments) {
    assignments.push({
      id: generateId(),
      automationId,
      automationCode,
      role: assignmentTemplate.role,
      assignee: resolveAssignee(assignmentTemplate.role, assignmentTemplate.department),
      department: assignmentTemplate.department,
      responsibility: assignmentTemplate.responsibility,
      isPrimary: assignmentTemplate.isPrimary,
    });
  }

  if (
    MANAGER_REQUIRED_RISK_LEVELS.includes(
      workOrder.riskLevel as (typeof MANAGER_REQUIRED_RISK_LEVELS)[number]
    ) &&
    !assignments.some((a) => a.role === "MANAGER")
  ) {
    assignments.push({
      id: generateId(),
      automationId,
      automationCode,
      role: "MANAGER",
      assignee: DEFAULT_ASSIGNEE_BY_ROLE.MANAGER,
      department: "Management",
      responsibility: "Approve high-risk automation execution",
      isPrimary: false,
    });
  }

  if (requiresVendor(workOrder) && !assignments.some((a) => a.role === "VENDOR")) {
    assignments.push({
      id: generateId(),
      automationId,
      automationCode,
      role: "VENDOR",
      assignee: DEFAULT_ASSIGNEE_BY_ROLE.VENDOR,
      department: "External",
      responsibility: "Execute specialized vendor work scope",
      isPrimary: false,
    });
  }

  return assignments;
}

/** Groups assignments by role. */
export function groupAssignmentsByRole(
  assignments: AutomationAssignment[]
): Record<AssignmentRole, AutomationAssignment[]> {
  const groups: Record<AssignmentRole, AutomationAssignment[]> = {
    OPERATOR: [],
    SUPERVISOR: [],
    MANAGER: [],
    VENDOR: [],
  };

  for (const assignment of assignments) {
    groups[assignment.role].push(assignment);
  }

  return groups;
}

export const assignmentEngine = {
  build: buildAssignments,
  groupByRole: groupAssignmentsByRole,
};
