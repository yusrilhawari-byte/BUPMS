import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { APP_DESCRIPTION, APP_NAME, APP_VERSION } from "@/lib/constants/app";

import { DevDiagnosticsRoot } from "@/features/dev/components/dev-diagnostics-root";
import { AuthProvider } from "@/features/auth/providers/auth-provider";
import { ExperienceProvider } from "@/features/experience/providers/experience-provider";
import { InvestigationProvider } from "@/features/experience/providers/investigation-provider";
import { WorkspaceProvider } from "@/features/experience/providers/workspace-provider";
import { PrivilegeElevationProvider } from "@/features/privilege-elevation/providers/privilege-elevation-provider";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  other: {
    version: APP_VERSION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AuthProvider>
          <PrivilegeElevationProvider>
            <ExperienceProvider>
              <WorkspaceProvider>
                <InvestigationProvider>{children}</InvestigationProvider>
              </WorkspaceProvider>
            </ExperienceProvider>
          </PrivilegeElevationProvider>
        </AuthProvider>
        <DevDiagnosticsRoot />
      </body>
    </html>
  );
}
