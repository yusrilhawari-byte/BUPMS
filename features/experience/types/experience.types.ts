import type { EXPERIENCE_THEME } from "@/features/experience/constants/design-tokens";

export type ExperienceThemeId = (typeof EXPERIENCE_THEME)["id"];

export type ExperienceLayoutVariant = "default" | "workspace";

export type ExperienceBreakpoint = "mobile" | "tablet" | "laptop" | "desktop" | "wide";

export type WorkspacePresentationContext = {
  equipmentId: string | null;
  equipmentLabel: string | null;
  areaLabel: string | null;
  plantLabel: string;
};

export type WorkspaceContextValue = WorkspacePresentationContext & {
  setWorkspace: (patch: Partial<WorkspacePresentationContext>) => void;
};

export type ExperienceLayoutContext = {
  variant: ExperienceLayoutVariant;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
};

export type ExperienceResponsiveContext = {
  breakpoint: ExperienceBreakpoint;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
};

export type ExperienceThemeContext = {
  themeId: ExperienceThemeId;
};

export type ExperiencePresentationContext = {
  reducedMotion: boolean;
};

export type ExperienceContextValue = {
  theme: ExperienceThemeContext;
  workspace: WorkspaceContextValue;
  responsive: ExperienceResponsiveContext;
  layout: ExperienceLayoutContext;
  presentation: ExperiencePresentationContext;
};
