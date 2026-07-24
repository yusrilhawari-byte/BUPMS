import { cn } from "@/lib/utils";

type PageShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function PageShell({ children, className }: PageShellProps) {
  return (
    <div
      className={cn(
        "flex min-h-svh flex-col items-center justify-center gap-6 bg-background px-4 py-10 sm:gap-8 sm:px-6 sm:py-12",
        className
      )}
    >
      {children}
    </div>
  );
}
