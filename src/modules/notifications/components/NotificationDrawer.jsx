import React from 'react';
import { SlideDrawer } from '../../../shared/components/SlideDrawer.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { listNotifications, markAllNotificationsRead } from '../services/notificationRepository.js';

export function NotificationDrawer({ isOpen, onClose, onNavigate }) {
  useDbTick();
  const { t } = useTranslation();
  const items = listNotifications();

  return (
    <SlideDrawer isOpen={isOpen} title={`🔔 ${t('notifications.title')}`} onClose={onClose}>
      <Button onClick={() => markAllNotificationsRead()}>{t('notifications.markAllRead')}</Button>
      {!items.length ? <EmptyState icon="🔔" message={t('notifications.empty')} /> : null}
      {items.map((n) => (
        <div
          key={n.id}
          className="card flex-col"
          style={{ opacity: n.isRead ? 0.6 : 1, cursor: 'pointer', gap: 4 }}
          onClick={() => { onNavigate?.(n.actionRoute); onClose(); }}
        >
          <strong className="text-sm">{t(n.titleKey)}</strong>
          {n.payload?.title ? <span className="text-muted text-sm">{n.payload.title}</span> : null}
        </div>
      ))}
    </SlideDrawer>
  );
}
