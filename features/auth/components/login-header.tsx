import { AppLogo } from "@/components/branding/app-logo";
import {
  APP_DESCRIPTION,
  APP_NAME,
  APP_TAGLINE,
} from "@/lib/constants/app";

export function LoginHeader() {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <AppLogo className="size-16 rounded-2xl" iconClassName="size-8" />
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {APP_NAME}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {APP_DESCRIPTION}
        </p>
        <p className="text-xs font-medium tracking-wide text-primary/80 uppercase">
          {APP_TAGLINE}
        </p>
      </div>
    </div>
  );
}
