import { insertRecord, listCollection, updateRecord } from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';

export function listNotifications() {
  return listCollection('notifications').sort((a, b) =>
    String(b.createdAt).localeCompare(String(a.createdAt))
  );
}

export function pushNotification({ type, titleKey, payload = {}, actionRoute = 'dashboard' }) {
  const existing = listCollection('notifications').find(
    (n) => !n.isRead && n.type === type && JSON.stringify(n.payload) === JSON.stringify(payload)
  );
  if (existing) return existing;
  const rec = {
    ...createMetaFields('ntf'),
    type,
    titleKey,
    payload,
    isRead: false,
    actionRoute
  };
  insertRecord('notifications', rec);
  emit(EVENT_NAMES.NOTIFICATION_CHANGED, { id: rec.id });
  return rec;
}

export function markAllNotificationsRead() {
  listCollection('notifications')
    .filter((n) => !n.isRead)
    .forEach((n) => updateRecord('notifications', n.id, { isRead: true }));
  emit(EVENT_NAMES.NOTIFICATION_CHANGED, { allRead: true });
}
