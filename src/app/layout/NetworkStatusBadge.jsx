import React from 'react';
import { useNetworkSync } from '../../shared/hooks/useNetworkSync.js';
import { useTranslation } from '../../shared/hooks/useTranslation.js';
import { smartSyncWithCloud } from '../../core/database/cloudSyncService.js';

export function NetworkStatusBadge() {
  const net = useNetworkSync();
  const { t } = useTranslation();

  let label = `💾 ${t('settings.statusLocalOnly')}`;
  let tone = 'primary';

  if (!net.isOnline) {
    label = `📴 ${t('settings.statusOffline')}`;
    tone = 'warning';
  } else if (net.cloudEnabled) {
    if (net.syncing) {
      label = '🔄 ...';
      tone = 'primary';
    } else if (net.pendingChanges) {
      label = `⏳ ${t('settings.statusPending')}`;
      tone = 'warning';
    } else {
      label = `🔥 ${t('settings.statusSynced')}`;
      tone = 'success';
    }
  }

  return (
    <button
      type="button"
      className={`badge badge-${tone}`}
      style={{ border: 'none', cursor: net.cloudEnabled && net.isOnline ? 'pointer' : 'default' }}
      onClick={() => {
        if (net.cloudEnabled && net.isOnline) smartSyncWithCloud();
      }}
      title={net.lastSyncedAt ? `Last synced: ${net.lastSyncedAt}` : label}
    >
      {label}
    </button>
  );
}
