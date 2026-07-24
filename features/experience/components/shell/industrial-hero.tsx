import { cn } from "@/lib/utils";
import {
  INDUSTRIAL_HERO,
  INDUSTRIAL_SPACING,
  INDUSTRIAL_TYPOGRAPHY,
} from "@/features/experience/constants/industrial-dark-tokens";

type IndustrialHeroProps = {
  greeting: string;
  shiftLabel?: string;
  plantStatus?: React.ReactNode;
  overallHealth?: React.ReactNode;
  summary?: React.ReactNode;
  quickActions?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
};

/**
 * APP-006-P1-R1 — Decision Hero shell.
 * Visual identity block; distinct from KPI cards. Content supplied by experience mappers.
 */
export function IndustrialHero({
  greeting,
  shiftLabel,
  plantStatus,
  overallHealth,
  summary,
  quickActions,
  className,
  children,
}: IndustrialHeroProps) {
  return (
    <section
      className={cn(
        INDUSTRIAL_HERO,
        INDUSTRIAL_SPACING.cardPadding,
        "flex flex-col justify-between",
        className
      )}
      aria-label="Decision hero"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <p className={INDUSTRIAL_TYPOGRAPHY.heroGreeting}>{greeting}</p>
          {shiftLabel ? (
            <p className={INDUSTRIAL_TYPOGRAPHY.heroSubline}>{shiftLabel}</p>
          ) : null}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start">
          <div className="grid gap-6 sm:grid-cols-2">
            {plantStatus ? <div>{plantStatus}</div> : null}
            {overallHealth ? <div>{overallHealth}</div> : null}
          </div>
          {quickActions ? (
            <div className="flex flex-wrap gap-2 lg:justify-end">{quickActions}</div>
          ) : null}
        </div>

        {summary ? <div className="max-w-3xl">{summary}</div> : null}
      </div>

      {children}
    </section>
  );
}
