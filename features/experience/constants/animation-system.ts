/**
 * APP-007 Part O — Motion system with reduced-motion support.
 */
export const MOTION = {
  duration: {
    hover: 150,
    expand: 200,
    drawer: 220,
    navigation: 250,
    workspace: 300,
  },
  easing: "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

export const MOTION_CLASSES = {
  hover: "motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out",
  expand: "motion-safe:transition-[height,opacity] motion-safe:duration-200 motion-safe:ease-out",
  drawer: "motion-safe:transition-transform motion-safe:duration-[220ms] motion-safe:ease-out",
  navigation: "motion-safe:transition-all motion-safe:duration-[250ms] motion-safe:ease-out",
  workspace: "motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-out",
  fade: "motion-safe:transition-opacity motion-safe:duration-200 motion-safe:ease-out",
} as const;

export function motionClass(
  key: keyof typeof MOTION_CLASSES,
  reducedMotion: boolean
): string {
  if (reducedMotion) return "";
  return MOTION_CLASSES[key];
}
