import { v4 as uuidv4 } from 'uuid';
import type { NotificationItem, NotificationType, RawNotificationItem } from '../types';

function parseRusDateToISO(dateStr: string): string {
  const [dd, mm, yyyy] = dateStr.split('.').map(Number);
  const d = new Date(yyyy, (mm ?? 1) - 1, dd ?? 1, 12, 0, 0);
  return d.toISOString();
}

function coerceType(t: string): NotificationType {
  const allowed: NotificationType[] = ['info', 'success', 'warning', 'error'];
  return (allowed as string[]).includes(t) ? (t as NotificationType) : 'info';
}

export async function fetchInitialNotifications(): Promise<NotificationItem[]> {
  const res = await fetch('/initialData.json', { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load initialData.json');
  const arr = await res.json() as RawNotificationItem[];

  return arr.map((x) => ({
    id: uuidv4(),
    text: x.text,
    isRead: Boolean(x.isRead),
    reason: x.reason ?? null,
    type: coerceType(x.type),
    createdAt: parseRusDateToISO(x.date),
  }));
}
