/**
 * @deprecated Import from `@/features/experience/constants/design-tokens` instead.
 * Retained for backward compatibility with APP-006-P1-R1 references.
 */
import { COMPOSITE } from "./design-tokens";

export {
  BREAKPOINTS as INDUSTRIAL_BREAKPOINTS,
  COMPOSITE,
  STATUS as INDUSTRIAL_STATUS,
  TRANSITIONS as INDUSTRIAL_MOTION,
  SPACING as INDUSTRIAL_SPACING,
  TYPOGRAPHY as INDUSTRIAL_TYPOGRAPHY,
  type ExperienceStatusId as IndustrialStatusId,
} from "./design-tokens";

export const INDUSTRIAL_CARD = COMPOSITE.card;
export const INDUSTRIAL_HERO = COMPOSITE.hero;
export const INDUSTRIAL_SIDEBAR =
  "bg-sidebar text-sidebar-foreground border-r border-sidebar-border/60";
