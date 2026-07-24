import { SHIFT_LABELS } from "@/features/engineering-variable-registry/constants/collection-strategy";
import { resolveShiftAt } from "@/features/engineering-variable-registry/utils/collection-strategy";
import type { ShiftType } from "@/features/engineering-variable-registry/types";
import type { AuthRoleId } from "@/features/auth/constants/roles";
import { AUTH_ROLE_IDS } from "@/features/auth/constants/roles";
import type { ResponsibleRole } from "@/features/engineering-variable-registry/types";

export function resolveCurrentShift(at: Date = new Date()): ShiftType {
  return resolveShiftAt(at);
}

export function getShiftLabel(shift: ShiftType): string {
  return SHIFT_LABELS[shift];
}

/** Maps auth role to EVR responsible role for mission filtering. */
export function mapAuthRoleToResponsibleRole(roleId: AuthRoleId): ResponsibleRole | undefined {
  switch (roleId) {
    case AUTH_ROLE_IDS.operator:
      return "operator";
    case AUTH_ROLE_IDS.supervisor:
    case AUTH_ROLE_IDS.plantManager:
      return "supervisor";
    case AUTH_ROLE_IDS.utilityEngineer:
    case AUTH_ROLE_IDS.engineeringManager:
      return "engineer";
    default:
      return undefined;
  }
}
