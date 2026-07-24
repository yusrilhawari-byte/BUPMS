import { APP_COPYRIGHT } from "@/lib/constants/app";
import { cn } from "@/lib/utils";

type AppFooterProps = {
  className?: string;
};

export function AppFooter({ className }: AppFooterProps) {
  return (
    <footer
      className={cn(
        "w-full max-w-[420px] text-center text-xs text-muted-foreground",
        className
      )}
    >
      <p>{APP_COPYRIGHT}</p>
    </footer>
  );
}
