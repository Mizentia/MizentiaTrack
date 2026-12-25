import React from 'react';
import { useNetworkSync } from '../../shared/hooks/useNetworkSync.js';
import { useTranslation } from '../../shared/hooks/useTranslation.js';
import { smartSyncWithCloud } from '../../core/database/cloudSyncService.js';

export function NetworkStatusBadge() {
  const net = useNetworkSync();
  const { t } = useTranslation();

  let label = t('settings.statusLocalOnly');
  let dot = '#6366f1';
  let tone = 'primary';

  if (!net.isOnline) {
    label = t('settings.statusOffline');
    dot = '#f59e0b';
    tone = 'warning';
  } else if (net.cloudEnabled) {
    if (net.syncing) {
      label = '...';
      dot = '#6366f1';
      tone = 'primary';
    } else if (net.pendingChanges) {
      label = t('settings.statusPending');
      dot = '#f59e0b';
      tone = 'warning';
    } else {
      label = t('settings.statusSynced');
      dot = '#10b981';
      tone = 'success';
    }
  }

  return (
    <button
      type="button"
      className={`status-pill badge-${tone}`}
      style={{ cursor: net.cloudEnabled && net.isOnline ? 'pointer' : 'default' }}
      onClick={() => {
        if (net.cloudEnabled && net.isOnline) smartSyncWithCloud();
      }}
      title={net.lastSyncedAt ? `Last synced: ${net.lastSyncedAt}` : label}
    >
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: dot }} />
      <span>{label}</span>
    </button>
  );
}
