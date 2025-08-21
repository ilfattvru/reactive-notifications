import type { NotificationItem } from '../types';

const STORAGE_KEY = 'notif_panel_v1';
let saveTimer: number | undefined;
const SAVE_DELAY = 150;

export function saveNotifications(items: NotificationItem[]) {
  if (saveTimer) window.clearTimeout(saveTimer);
  const snapshot = items;
  const write = () => {
    try {
      const payload = JSON.stringify(snapshot);
      localStorage.setItem(STORAGE_KEY, payload);
    } catch (e) {
      console.error('Failed to save notifications:', e);
    }
  };
  saveTimer = window.setTimeout(() => {
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(write);
    } else {
      // Defer to next tick to avoid blocking user interactions
      setTimeout(write, 0);
    }
  }, SAVE_DELAY);
}

export function loadNotifications(): NotificationItem[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch (e) {
    console.error('Failed to load notifications:', e);
    return null;
  }
}
