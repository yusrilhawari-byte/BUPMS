import { UserRound } from "lucide-react";

import { cn } from "@/lib/utils";

type UserAvatarProps = {
  name: string;
  avatarUrl?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZE_MAP = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-14 text-base",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function UserAvatar({ name, avatarUrl, size = "md", className }: UserAvatarProps) {
  const initials = getInitials(name);

  if (avatarUrl && !avatarUrl.endsWith("default.svg")) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className={cn("rounded-full object-cover", SIZE_MAP[size], className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-primary/10 font-medium text-primary",
        SIZE_MAP[size],
        className
      )}
      aria-label={name}
    >
      {initials || <UserRound className="size-4" aria-hidden="true" />}
    </div>
  );
}
