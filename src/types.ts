export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface NotificationItem {
  id: string;
  text: string;
  isRead: boolean;
  reason?: string | null;
  type: NotificationType;
  createdAt: string;
}

export interface RawNotificationItem {
    type: string;
    text: string;
    date: string;
    reason: string | null;
    isRead: boolean;
}
