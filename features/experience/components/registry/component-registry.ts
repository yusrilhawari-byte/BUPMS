import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { ExperienceTrendBadge } from "@/features/experience/components/badges/experience-trend-badge";
import { StatusStrip } from "@/features/experience/components/chrome/status-strip";
import { UniversalChrome } from "@/features/experience/components/chrome/universal-chrome";
import { ExperienceContextBar } from "@/features/experience/components/chrome/experience-context-bar";
import { ExperiencePageTitle } from "@/features/experience/components/chrome/experience-page-title";
import { ExperienceSectionHeader } from "@/features/experience/components/chrome/experience-section-header";
import { DecisionCard } from "@/features/experience/components/decision/decision-card";
import { DigitalTwinV2 } from "@/features/experience/components/digital-twin/digital-twin-v2";
import { BoilerHouseDigitalTwin } from "@/features/experience/components/digital-twin/boiler-house-digital-twin";
import { EngineeringExplorer } from "@/features/experience/components/explorer/engineering-explorer";
import { BusinessImpactCard } from "@/features/experience/components/executive/business-impact-card";
import { CriticalAlertsSection } from "@/features/experience/components/executive/critical-alerts-section";
import { EngineeringCopilot } from "@/features/experience/components/executive/engineering-copilot";
import { EngineeringEvidenceSection } from "@/features/experience/components/executive/engineering-evidence-section";
import { EngineeringIntelligenceCard } from "@/features/experience/components/executive/engineering-intelligence-card";
import { EquipmentContextBar } from "@/features/experience/components/executive/equipment-context-bar";
import { ExecutiveDecisionCenter } from "@/features/experience/components/executive/executive-decision-center";
import { ExecutiveHero } from "@/features/experience/components/executive/executive-hero";
import { MiniPlantStatusMap } from "@/features/experience/components/executive/mini-plant-status-map";
import { PrimaryKpiSection } from "@/features/experience/components/executive/primary-kpi-section";
import {
  BOILER_QUICK_ACTIONS,
  MISSION_QUICK_ACTIONS,
  QuickActionBar,
  WATER_TREATMENT_QUICK_ACTIONS,
} from "@/features/experience/components/executive/quick-action-bar";
import { RecentActivityFeed } from "@/features/experience/components/executive/recent-activity-feed";
import { EquipmentQuickCard } from "@/features/experience/components/equipment/equipment-quick-card";
import { EquipmentQuickCardV2 } from "@/features/experience/components/equipment/equipment-quick-card-v2";
import { EngineeringTimeline } from "@/features/experience/components/timeline/engineering-timeline";
import {
  SectionBody,
  SectionFooter,
  SectionShell,
  SectionToolbar,
} from "@/features/experience/components/sections/section-shell";
import { SECTION_REGISTRY } from "@/features/experience/components/sections/section-registry";
import { EngineeringWorkspace, WORKSPACE_TABS } from "@/features/experience/components/workspace/engineering-workspace";
import { IndustrialHero } from "@/features/experience/components/shell/industrial-hero";
import {
  ExperienceContent,
  ExperienceFooter,
  ExperienceHeader,
  ExperienceLayout,
  ExperiencePage,
  ExperienceWorkspaceLayout,
  PageContainer,
  SidebarLayout,
} from "@/features/experience/layout";
import { MOTION, MOTION_CLASSES } from "@/features/experience/constants/animation-system";
import {
  BACKGROUND,
  COMPOSITE,
  CONTROL,
  ELEVATION,
  EXPERIENCE_THEME,
  FOCUS,
  GRID,
  LOADING,
  PANEL_ELEVATION,
  RADIUS,
  SPACING,
  STATUS,
  SURFACE,
  TRANSITIONS,
  TYPOGRAPHY,
} from "@/features/experience/constants/design-tokens";
import { PRODUCT_LANGUAGE, productLabel } from "@/features/experience/constants/product-language";

/**
 * APP-007 Part N — Component Registry V2.
 * Presentation-only. Nothing exported outside registry for experience surfaces.
 */
export const EXPERIENCE_COMPONENT_REGISTRY = {
  tokens: {
    EXPERIENCE_THEME,
    SPACING,
    TYPOGRAPHY,
    RADIUS,
    ELEVATION,
    SURFACE,
    BACKGROUND,
    STATUS,
    TRANSITIONS,
    COMPOSITE,
    FOCUS,
    GRID,
    PANEL_ELEVATION,
    LOADING,
    CONTROL,
    MOTION,
    MOTION_CLASSES,
    PRODUCT_LANGUAGE,
    productLabel,
  },
  shells: {
    ExperienceLayout,
    ExperienceWorkspaceLayout,
    SidebarLayout,
    PageContainer,
    ExperienceContent,
    ExperienceFooter,
    ExperienceHeader,
    IndustrialHero,
    UniversalChrome,
  },
  workspace: {
    EngineeringWorkspace,
    WORKSPACE_TABS,
  },
  sections: {
    SectionShell,
    SectionToolbar,
    SectionBody,
    SectionFooter,
    SECTION_REGISTRY,
  },
  layout: {
    ExperiencePage,
  },
  cards: {
    DecisionCard,
    BusinessImpactCard,
    EngineeringIntelligenceCard,
    EquipmentQuickCard,
    EquipmentQuickCardV2,
    Card,
    CardHeader,
    CardTitle,
    CardContent,
  },
  timeline: {
    EngineeringTimeline,
  },
  explorer: {
    EngineeringExplorer,
  },
  quickActions: {
    QuickActionBar,
    BOILER_QUICK_ACTIONS,
    MISSION_QUICK_ACTIONS,
    WATER_TREATMENT_QUICK_ACTIONS,
  },
  context: {
    ExperienceContextBar,
    EquipmentContextBar,
    StatusStrip,
  },
  evidence: {
    EngineeringEvidenceSection,
  },
  digitalTwin: {
    DigitalTwinV2,
    BoilerHouseDigitalTwin,
  },
  engineeringBlocks: {
    EngineeringCopilot,
    PrimaryKpiSection,
    CriticalAlertsSection,
    RecentActivityFeed,
    MiniPlantStatusMap,
  },
  hero: {
    ExecutiveHero,
    DecisionCard,
  },
  badges: {
    ExperienceStatusBadge,
    ExperienceTrendBadge,
  },
  chrome: {
    ExperiencePageTitle,
    ExperienceSectionHeader,
    UniversalChrome,
    StatusStrip,
  },
  animations: {
    MOTION,
    MOTION_CLASSES,
  },
  typography: {
    productLabel,
  },
  /** Legacy — retained for backward compatibility during migration */
  legacy: {
    ExecutiveDecisionCenter,
    Button,
  },
} as const;

export type ExperienceRegistryCategory = keyof typeof EXPERIENCE_COMPONENT_REGISTRY;

export function getExperienceComponent<
  C extends ExperienceRegistryCategory,
  K extends keyof (typeof EXPERIENCE_COMPONENT_REGISTRY)[C],
>(category: C, name: K) {
  return EXPERIENCE_COMPONENT_REGISTRY[category][name];
}
