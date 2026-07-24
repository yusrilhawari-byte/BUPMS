/**
 * APP-006 Phase 1 — Centralized design tokens (single source of truth).
 * Presentation only. Maps to CSS variables in app/globals.css.
 */

export const EXPERIENCE_THEME = {
  id: "industrial-dark" as const,
  label: "Industrial Dark",
} as const;

/** Spacing scale — wide industrial layout. */
export const SPACING = {
  pageX: "px-6 sm:px-8 lg:px-10 xl:px-12",
  pageY: "py-8 sm:py-10 lg:py-12",
  sectionGap: "gap-8 lg:gap-10",
  stackGap: "gap-4 sm:gap-6",
  cardPadding: "p-6 sm:p-8",
  headerPadding: "px-4 py-5 sm:px-6",
  sidebarWidth: "w-64",
  contentMaxWidth: "max-w-[1920px]",
  heroMinHeight: "min-h-[32vh]",
} as const;

/** Typography hierarchy. */
export const TYPOGRAPHY = {
  pageTitle: "text-2xl font-semibold tracking-tight sm:text-3xl",
  sectionTitle: "text-lg font-medium tracking-tight",
  sectionDescription: "text-sm text-muted-foreground",
  heroGreeting: "text-3xl font-semibold tracking-tight sm:text-4xl",
  heroSubline: "text-base text-muted-foreground",
  kpiPrimary: "text-4xl font-semibold tabular-nums tracking-tight sm:text-5xl",
  kpiSecondary: "text-2xl font-medium tabular-nums",
  label: "text-xs uppercase tracking-wider text-muted-foreground",
  body: "text-sm leading-relaxed",
  caption: "text-xs text-muted-foreground",
} as const;

/** Border radius. */
export const RADIUS = {
  sm: "rounded-lg",
  md: "rounded-xl",
  lg: "rounded-2xl",
  full: "rounded-full",
} as const;

/** Elevation / shadows — floating cards. */
export const ELEVATION = {
  card: "shadow-[var(--shadow-industrial-card)]",
  hero: "shadow-[var(--shadow-industrial-hero)]",
  none: "shadow-none",
} as const;

/** Surface classes. */
export const SURFACE = {
  card: "rounded-2xl border border-border/40 bg-card",
  hero: "rounded-2xl border border-border/30 bg-[var(--hero-background)]",
  inset: "rounded-xl border border-border/30 bg-muted/30",
  popover: "rounded-xl border border-border/40 bg-popover",
} as const;

/** Background layers. */
export const BACKGROUND = {
  canvas: "bg-background",
  sidebar: "bg-sidebar text-sidebar-foreground",
  header: "bg-background/90 backdrop-blur-md",
  muted: "bg-muted/30",
} as const;

/** Engineering status — semantic colors only. */
export const STATUS = {
  healthy: {
    id: "healthy" as const,
    label: "Healthy",
    cssVar: "--status-healthy",
    dot: "bg-[var(--status-healthy)]",
    text: "text-[var(--status-healthy)]",
    ring: "ring-[var(--status-healthy)]/30",
  },
  attention: {
    id: "attention" as const,
    label: "Attention",
    cssVar: "--status-attention",
    dot: "bg-[var(--status-attention)]",
    text: "text-[var(--status-attention)]",
    ring: "ring-[var(--status-attention)]/30",
  },
  critical: {
    id: "critical" as const,
    label: "Critical",
    cssVar: "--status-critical",
    dot: "bg-[var(--status-critical)]",
    text: "text-[var(--status-critical)]",
    ring: "ring-[var(--status-critical)]/30",
  },
  information: {
    id: "information" as const,
    label: "Information",
    cssVar: "--status-information",
    dot: "bg-[var(--status-information)]",
    text: "text-[var(--status-information)]",
    ring: "ring-[var(--status-information)]/30",
  },
  offline: {
    id: "offline" as const,
    label: "Offline",
    cssVar: "--status-offline",
    dot: "bg-[var(--status-offline)]",
    text: "text-[var(--status-offline)]",
    ring: "ring-[var(--status-offline)]/30",
  },
} as const;

export type ExperienceStatusId = (typeof STATUS)[keyof typeof STATUS]["id"];

/** Motion / transitions — APP-006 Phase 2 motion system. */
export const TRANSITIONS = {
  instant: "transition-all duration-150 ease-out",
  fast: "transition-all duration-200 ease-out",
  moderate: "transition-all duration-220 ease-out",
  fade: "transition-opacity duration-200 ease-out",
  fadeSlow: "transition-opacity duration-220 ease-out",
  slide: "transition-transform duration-200 ease-out",
  expand: "transition-[height,opacity] duration-220 ease-out",
  collapse: "transition-[height,opacity] duration-200 ease-out",
  hover: "transition-colors duration-150 ease-out",
  scaleHover: "hover:scale-[1.01] active:scale-[0.99] transition-transform duration-150 ease-out",
} as const;

/** Responsive breakpoints (px). */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  laptop: 1280,
  desktop: 1440,
  wide: 1920,
} as const;

/** Composed utility classes. */
export const COMPOSITE = {
  card: `${SURFACE.card} ${ELEVATION.card}`,
  hero: `${SURFACE.hero} ${ELEVATION.hero} ${SPACING.heroMinHeight}`,
  sidebar: `${BACKGROUND.sidebar} border-r border-sidebar-border/60`,
  pageContainer: `mx-auto w-full ${SPACING.contentMaxWidth} flex-1 ${SPACING.pageX} ${SPACING.pageY}`,
  section: `${SURFACE.card} ${ELEVATION.card}`,
  panel: `${SURFACE.inset}`,
} as const;

/** APP-007 Design System V2 additions. */
export const FOCUS = {
  ring: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
} as const;

export const GRID = {
  section: "grid gap-8 lg:gap-10",
  panel: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
  kpi: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
} as const;

export const PANEL_ELEVATION = {
  base: ELEVATION.card,
  raised: "shadow-[var(--shadow-industrial-hero)]",
  inset: "shadow-none",
} as const;

export const LOADING = {
  shimmer: "animate-pulse bg-muted/40",
  skeleton: "rounded-lg bg-muted/30 animate-pulse",
} as const;

export const CONTROL = {
  spacing: "gap-3 sm:gap-4",
  toolbar: "flex flex-wrap items-center gap-2",
} as const;
