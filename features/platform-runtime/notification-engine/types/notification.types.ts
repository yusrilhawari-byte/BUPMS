import type { Identifier, Timestamp } from "@/lib/core/types/common";

export type NotificationPriority = "low" | "normal" | "high";

export type NotificationRecord = {
  id: Identifier;
  eventType: string;
  title: string;
  message: string;
  recipientId?: Identifier;
  priority: NotificationPriority;
  createdAt: Timestamp;
  read: boolean;
};
