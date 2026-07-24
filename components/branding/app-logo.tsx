import { Factory } from "lucide-react";

import { cn } from "@/lib/utils";

type AppLogoProps = {
  className?: string;
  iconClassName?: string;
};

export function AppLogo({ className, iconClassName }: AppLogoProps) {
  return (
    <div
      className={cn(
        "flex size-14 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20",
        className
      )}
      aria-hidden="true"
    >
      <Factory
        className={cn("size-7 text-primary", iconClassName)}
        strokeWidth={1.5}
      />
    </div>
  );
}
