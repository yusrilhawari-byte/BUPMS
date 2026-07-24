/**
 * Centralized application configuration.
 * Single source for app identity, plant context, and system settings.
 */

export type AppConfig = {
  applicationName: string;
  applicationDescription: string;
  applicationTagline: string;
  version: string;
  buildVersion: string;
  organization: string;
  timeZone: string;
  plantName: string;
  companyLogoPlaceholder: string;
  systemTheme: "light" | "dark" | "system";
  poweredBy: string;
  copyright: string;
  /** Placeholder for future API base URL */
  apiBaseUrl: string | null;
};

export const APP_CONFIG: AppConfig = {
  applicationName: "BUPMS",
  applicationDescription: "Boiler Utility Performance Management System",
  applicationTagline: "Engineering Decision Support Platform",
  version: "0.1.0",
  buildVersion: "0.1.0-foundation",
  organization: "BUPMS Engineering",
  timeZone: "Asia/Bangkok",
  plantName: "Plant A — Utility Boiler House",
  companyLogoPlaceholder: "/logo-placeholder.svg",
  systemTheme: "light",
  poweredBy: "Powered by JARVIS Engineering Engine",
  copyright: "© 2026 BUPMS",
  apiBaseUrl: null, // TODO: Set when API layer is implemented
};
