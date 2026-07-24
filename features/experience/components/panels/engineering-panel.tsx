/**
 * APP-007 Part 6 — Universal Engineering Panel system.
 * Aliases SectionShell primitives with product language naming.
 */
export {
  SectionShell as EngineeringPanel,
  SectionToolbar as EngineeringPanelToolbar,
  SectionBody as EngineeringPanelBody,
  SectionFooter as EngineeringPanelFooter,
} from "@/features/experience/components/sections/section-shell";

export { SectionShell as EngineeringPanelHeader } from "@/features/experience/components/sections/section-shell";

/** Collapse behavior is built into EngineeringPanel via collapsible prop. */
export function EngineeringPanelCollapse() {
  return null;
}
