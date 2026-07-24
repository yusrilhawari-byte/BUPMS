import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ApprovalNotificationEvent } from "@/features/engineering-approval/types";

type NotificationCardProps = {
  notifications: ApprovalNotificationEvent[];
};

export function NotificationCard({ notifications }: NotificationCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Notification Events</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {notifications.length === 0 ? (
          <p className="text-sm text-muted-foreground">No notification events.</p>
        ) : (
          notifications.map((event) => (
            <div
              key={event.id}
              className="rounded-lg border border-border/40 px-3 py-2 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium capitalize">{event.type.replace(/-/g, " ")}</span>
                <span className="text-muted-foreground">
                  {new Date(event.timestamp).toLocaleString()}
                </span>
              </div>
              <p className="mt-1">{event.message}</p>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
