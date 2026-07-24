import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Bot,
  CheckCircle2,
  ClipboardList,
  Crown,
  Database,
  Droplets,
  FileBarChart,
  FileText,
  Flame,
  Gauge,
  LayoutDashboard,
  PlayCircle,
  Radio,
  Settings,
  ShieldCheck,
  Variable,
  Workflow,
} from "lucide-react";

export type NavItem = {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  implemented?: boolean;
};

export type NavGroup = {
  id: string;
  label: string;
  items: NavItem[];
};

export const MAIN_NAV_ITEMS: NavItem[] = [
  { id: "executive-dashboard", label: "Executive Dashboard", href: "/executive-dashboard", icon: Crown, implemented: true },
  { id: "dashboard", label: "Live Dashboard", href: "/dashboard", icon: Radio, implemented: true },
  { id: "mission-control", label: "Mission Control", href: "/mission-control", icon: LayoutDashboard, implemented: true },
  { id: "logsheet", label: "Production Logsheet", href: "/logsheet", icon: ClipboardList, implemented: true },
  { id: "observations", label: "Observations", href: "/observations", icon: Gauge, implemented: true },
  { id: "snapshots", label: "Snapshots", href: "/snapshots", icon: Database, implemented: true },
  { id: "executions", label: "Executions", href: "/executions", icon: PlayCircle, implemented: true },
  { id: "analysis", label: "Analysis", href: "/analysis", icon: Activity, implemented: true },
  { id: "shift-reports", label: "Shift Reports", href: "/shift-reports", icon: FileText, implemented: true },
  { id: "approvals", label: "Approvals", href: "/approvals", icon: ShieldCheck, implemented: true },
  { id: "system-validation", label: "System Validation", href: "/system-validation", icon: CheckCircle2, implemented: true },
  { id: "engineering-session", label: "Engineering Session", href: "/engineering-session", icon: Workflow, implemented: true },
  { id: "boiler", label: "Boiler", href: "/boiler?health=true&openEvidence=true", icon: Flame, implemented: true },
  { id: "water-treatment", label: "Water Treatment", href: "/boiler?discipline=water-treatment&openEvidence=true", icon: Droplets, implemented: true },
  { id: "combustion", label: "Combustion", href: "/boiler?discipline=combustion&openEvidence=true", icon: Gauge, implemented: true },
  { id: "master-data", label: "Master Data", href: "/master-data", icon: Database, implemented: true },
  { id: "engineering-variables", label: "EVR", href: "/engineering-variables", icon: Variable, implemented: true },
  { id: "reports", label: "Report Export", href: "/reports/export", icon: FileBarChart, implemented: true },
  { id: "jarvis", label: "JARVIS", href: "#jarvis", icon: Bot, implemented: false },
  { id: "settings", label: "Settings", href: "#settings", icon: Settings, implemented: false },
];

/** APP-006 Phase 2 — Grouped sidebar navigation. */
export const NAV_GROUPS: NavGroup[] = [
  {
    id: "executive",
    label: "Executive",
    items: [
      { id: "executive-dashboard", label: "Executive Dashboard", href: "/executive-dashboard", icon: Crown, implemented: true },
      { id: "dashboard", label: "Performance", href: "/dashboard", icon: Radio, implemented: true },
      { id: "executive-cost", label: "Cost", href: "/executive-dashboard", icon: FileBarChart, implemented: true },
      { id: "reports", label: "Reports", href: "/reports/export", icon: FileBarChart, implemented: true },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    items: [
      { id: "mission-control", label: "Mission Control", href: "/mission-control", icon: LayoutDashboard, implemented: true },
      { id: "logsheet", label: "Production Logsheet", href: "/logsheet", icon: ClipboardList, implemented: true },
      { id: "shift-reports", label: "Shift Report", href: "/shift-reports", icon: FileText, implemented: true },
      { id: "dashboard-monitor", label: "Plant Monitor", href: "/dashboard", icon: Gauge, implemented: true },
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    items: [
      { id: "boiler", label: "Boilers", href: "/boiler?health=true&openEvidence=true", icon: Flame, implemented: true },
      { id: "water-treatment", label: "Water Treatment", href: "/boiler?discipline=water-treatment&openEvidence=true", icon: Droplets, implemented: true },
      { id: "combustion", label: "Combustion", href: "/boiler?discipline=combustion&openEvidence=true", icon: Gauge, implemented: true },
      { id: "analysis", label: "Analysis", href: "/analysis", icon: Activity, implemented: true },
    ],
  },
  {
    id: "administration",
    label: "Administration",
    items: [
      { id: "users", label: "Users", href: "/users", icon: Workflow, implemented: true },
      { id: "approvals", label: "Approvals", href: "/approvals", icon: ShieldCheck, implemented: true },
      { id: "master-data", label: "Configuration", href: "/master-data", icon: Database, implemented: true },
    ],
  },
];
