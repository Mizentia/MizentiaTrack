import React, { useState } from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { StatusBadge } from '../../../shared/components/StatusBadge.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { useNetworkSync } from '../../../shared/hooks/useNetworkSync.js';
import { cloudSyncAdapter } from '../../../core/database/cloudSyncAdapter.js';
import {
  pullCloudToLocal,
  pushLocalToCloud,
  smartSyncWithCloud
} from '../../../core/database/cloudSyncService.js';
import { FirebaseConfigForm } from './FirebaseConfigForm.jsx';

export function CloudSyncPanel() {
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const net = useNetworkSync();
  const [form, setForm] = useState(() => cloudSyncAdapter.getConfig());
  const [message, setMessage] = useState('');

  function handleSave() {
    cloudSyncAdapter.configure(form);
    setMessage('✓ Configuration saved locally');
  }

  async function runAction(actionFn, okMsg) {
    cloudSyncAdapter.configure(form);
    setMessage('...');
    const res = await actionFn();
    setMessage(res.ok ? `✓ ${okMsg}` : `⚠ ${res.reason}`);
  }

  return (
    <div className="card flex-col">
      <div className="flex-between">
        <h3 className="font-bold">🔥 {t('settings.cloudSync')}</h3>
        <div className="flex-row">
          <StatusBadge tone={net.isOnline ? 'success' : 'warning'}>
            {net.isOnline ? `🟢 ${t('settings.statusOnline')}` : `📴 ${t('settings.statusOffline')}`}
          </StatusBadge>
          {net.cloudEnabled ? (
            <StatusBadge tone={net.pendingChanges ? 'warning' : 'primary'}>
              {net.pendingChanges ? `⏳ ${t('settings.statusPending')}` : `☁️ ${t('settings.statusSynced')}`}
            </StatusBadge>
          ) : null}
        </div>
      </div>

      <label className="flex-row text-sm">
        <input
          type="checkbox"
          disabled={!canWrite}
          checked={Boolean(form.enabled)}
          onChange={(e) => setForm((p) => ({ ...p, enabled: e.target.checked }))}
        />
        <span>{t('settings.enableFirebase')}</span>
      </label>

      {form.enabled ? (
        <>
          <label className="flex-row text-sm">
            <input
              type="checkbox"
              disabled={!canWrite}
              checked={Boolean(form.autoSync)}
              onChange={(e) => setForm((p) => ({ ...p, autoSync: e.target.checked }))}
            />
            <span>{t('settings.autoSyncOnline')}</span>
          </label>
          <FirebaseConfigForm form={form} setForm={setForm} disabled={!canWrite} />
        </>
      ) : null}

      {message ? <p className="text-sm text-muted">{message}</p> : null}
      {net.lastSyncError ? <p className="text-sm text-danger">{net.lastSyncError}</p> : null}

      {canWrite ? (
        <div className="flex-row">
          <Button variant="primary" onClick={handleSave}>{t('common.save')}</Button>
          {form.enabled ? (
            <>
              <Button variant="success" disabled={!net.isOnline || net.syncing} onClick={() => runAction(smartSyncWithCloud, 'Synced with Firebase')}>
                🔄 {t('settings.syncNow')}
              </Button>
              <Button disabled={!net.isOnline || net.syncing} onClick={() => runAction(pushLocalToCloud, 'Pushed to Firebase')}>
                ⬆ {t('settings.pushCloud')}
              </Button>
              <Button disabled={!net.isOnline || net.syncing} onClick={() => runAction(pullCloudToLocal, 'Pulled from Firebase')}>
                ⬇ {t('settings.pullCloud')}
              </Button>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
