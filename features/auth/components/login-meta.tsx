import { APP_POWERED_BY, APP_VERSION } from "@/lib/constants/app";

export function LoginMeta() {
  return (
    <div className="space-y-1 border-t border-border/60 pt-5 text-center">
      <p className="text-xs text-muted-foreground">{APP_POWERED_BY}</p>
      <p className="text-xs font-medium text-muted-foreground/80">
        Version {APP_VERSION}
      </p>
    </div>
  );
}
