"use client";

import { useEffect, useState } from "react";

import { BREAKPOINTS } from "@/features/experience/constants/design-tokens";
import type { ExperienceBreakpoint } from "@/features/experience/types/experience.types";

function resolveBreakpoint(width: number): ExperienceBreakpoint {
  if (width >= BREAKPOINTS.wide) return "wide";
  if (width >= BREAKPOINTS.desktop) return "desktop";
  if (width >= BREAKPOINTS.laptop) return "laptop";
  if (width >= BREAKPOINTS.md) return "tablet";
  return "mobile";
}

export function useResponsiveBreakpoint() {
  const [breakpoint, setBreakpoint] = useState<ExperienceBreakpoint>("desktop");

  useEffect(() => {
    function update() {
      setBreakpoint(resolveBreakpoint(window.innerWidth));
    }

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return {
    breakpoint,
    isMobile: breakpoint === "mobile",
    isTablet: breakpoint === "tablet",
    isDesktop: breakpoint === "laptop" || breakpoint === "desktop" || breakpoint === "wide",
  };
}
