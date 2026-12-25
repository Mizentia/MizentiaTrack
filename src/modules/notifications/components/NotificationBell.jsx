import React from 'react';
import { IconButton } from '../../../shared/components/IconButton.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { listNotifications } from '../services/notificationRepository.js';

export function NotificationBell({ onOpen }) {
  useDbTick();
  const unread = listNotifications().filter((n) => !n.isRead).length;
  return (
    <IconButton
      icon="🔔"
      label="Notifications"
      badge={unread > 0 ? unread : null}
      onClick={onOpen}
    />
  );
}
