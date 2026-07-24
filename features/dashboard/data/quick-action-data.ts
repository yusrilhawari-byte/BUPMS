export type QuickActionItem = {
  id: string;
  label: string;
  href: string;
  implemented?: boolean;
};

export const QUICK_ACTION_DATA: QuickActionItem[] = [
  { id: "boiler", label: "Boiler", href: "/boiler?issueId=issue-1&openEvidence=true", implemented: true },
  { id: "water", label: "Water", href: "/boiler?discipline=water-treatment&openEvidence=true", implemented: true },
  { id: "reports", label: "Reports", href: "#", implemented: false },
  { id: "jarvis", label: "JARVIS", href: "#", implemented: false },
  { id: "settings", label: "Settings", href: "#", implemented: false },
];
